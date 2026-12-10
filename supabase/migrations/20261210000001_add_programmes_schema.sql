-- =================================================================
-- PART A: MULTI-PROGRAMME SCHEMA & BACKFILL (ZERO-DOWNTIME SAFE)
-- Run BEFORE deploying updated application code.
-- Do NOT insert JUPEB fee rows until AFTER updated code is live.
-- =================================================================

-- 1. Programmes reference catalog
CREATE TABLE IF NOT EXISTS public.programmes (
  code              TEXT        PRIMARY KEY,
  name              TEXT        NOT NULL,
  full_name         TEXT        NOT NULL,
  award_title       TEXT        NOT NULL,
  duration          TEXT        NOT NULL DEFAULT '1 Academic Year',
  app_number_prefix TEXT        NOT NULL UNIQUE,
  description       TEXT,
  active            BOOLEAN     NOT NULL DEFAULT true,
  sort_order        INT         NOT NULL DEFAULT 0,
  config            JSONB       NOT NULL DEFAULT '{}'::jsonb,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.programmes (
  code, name, full_name, award_title, duration, app_number_prefix, description, active, sort_order, config
) VALUES
  (
    'IJMB',
    'IJMB',
    'Interim Joint Matriculation Board',
    'IJMB Advanced Level Certificate',
    '1 Academic Year',
    'IJMB',
    'Interim Joint Matriculation Board A-Level programme for 200-level Direct Entry admission into Nigerian universities.',
    true,
    1,
    '{"min_olevel_credits": 5, "require_english": true, "require_mathematics": true}'::jsonb
  ),
  (
    'JUPEB',
    'JUPEB',
    'Joint Universities Preliminary Examinations Board',
    'JUPEB Advanced Level Certificate',
    '1 Academic Year',
    'JUPEB',
    'Joint Universities Preliminary Examinations Board A-Level programme for 200-level Direct Entry admission into Nigerian universities.',
    false,
    2,
    '{"min_olevel_credits": 5, "require_english": true, "require_mathematics": true}'::jsonb
  )
ON CONFLICT (code) DO UPDATE SET
  name = EXCLUDED.name,
  full_name = EXCLUDED.full_name,
  award_title = EXCLUDED.award_title,
  duration = EXCLUDED.duration,
  app_number_prefix = EXCLUDED.app_number_prefix,
  description = EXCLUDED.description,
  sort_order = EXCLUDED.sort_order,
  updated_at = NOW();

ALTER TABLE public.programmes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public: read programmes" ON public.programmes;
DROP POLICY IF EXISTS "Admins: manage programmes" ON public.programmes;

CREATE POLICY "Public: read programmes"
  ON public.programmes FOR SELECT USING (true);

CREATE POLICY "Admins: manage programmes"
  ON public.programmes FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP TRIGGER IF EXISTS programmes_updated_at ON public.programmes;
CREATE TRIGGER programmes_updated_at
  BEFORE UPDATE ON public.programmes
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();


-- 2. Applications: programme_code + programme_data + immutability guard
ALTER TABLE public.applications
  ADD COLUMN IF NOT EXISTS programme_code TEXT NOT NULL DEFAULT 'IJMB' REFERENCES public.programmes(code),
  ADD COLUMN IF NOT EXISTS programme_data JSONB NOT NULL DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_applications_programme_status
  ON public.applications (programme_code, status);

CREATE OR REPLACE FUNCTION public.prevent_programme_change_after_payment()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.programme_code IS DISTINCT FROM OLD.programme_code THEN
    IF OLD.form_fee_paid = true
       OR OLD.status NOT IN ('draft', 'payment_pending')
       OR EXISTS (SELECT 1 FROM public.payments p WHERE p.application_id = OLD.id) THEN
      RAISE EXCEPTION 'Programme cannot be changed after payment or submission';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS enforce_programme_immutability ON public.applications;
CREATE TRIGGER enforce_programme_immutability
  BEFORE UPDATE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION public.prevent_programme_change_after_payment();


-- 3. Concurrency-safe, programme-scoped application number sequences
CREATE TABLE IF NOT EXISTS public.application_number_sequences (
  programme_code TEXT NOT NULL REFERENCES public.programmes(code),
  year           INT  NOT NULL,
  last_value     INT  NOT NULL DEFAULT 0,
  PRIMARY KEY (programme_code, year)
);

-- Backfill sequence high-water marks from existing IJMB applications
INSERT INTO public.application_number_sequences (programme_code, year, last_value)
SELECT
  COALESCE(a.programme_code, 'IJMB') AS programme_code,
  SPLIT_PART(a.application_number, '/', 2)::INT AS year,
  MAX(SPLIT_PART(a.application_number, '/', 3)::INT) AS last_value
FROM public.applications a
WHERE a.application_number ~ '^(IJMB|JUPEB)/[0-9]{4}/[0-9]+$'
GROUP BY COALESCE(a.programme_code, 'IJMB'), SPLIT_PART(a.application_number, '/', 2)::INT
ON CONFLICT (programme_code, year) DO UPDATE
SET last_value = GREATEST(public.application_number_sequences.last_value, EXCLUDED.last_value);

CREATE OR REPLACE FUNCTION public.generate_app_number()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  prog_code   TEXT := COALESCE(NEW.programme_code, 'IJMB');
  prog_prefix TEXT;
  year_num    INT  := EXTRACT(YEAR FROM NOW())::INT;
  seq_num     INT;
BEGIN
  SELECT app_number_prefix INTO prog_prefix
  FROM public.programmes
  WHERE code = prog_code;

  IF prog_prefix IS NULL THEN
    prog_prefix := prog_code;
  END IF;

  INSERT INTO public.application_number_sequences (programme_code, year, last_value)
  VALUES (prog_code, year_num, 1)
  ON CONFLICT (programme_code, year) DO UPDATE
  SET last_value = public.application_number_sequences.last_value + 1
  RETURNING last_value INTO seq_num;

  NEW.application_number := prog_prefix || '/' || year_num::TEXT || '/' || LPAD(seq_num::TEXT, 5, '0');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_app_number ON public.applications;
CREATE TRIGGER set_app_number
  BEFORE INSERT ON public.applications
  FOR EACH ROW WHEN (NEW.application_number IS NULL)
  EXECUTE FUNCTION public.generate_app_number();


-- 4. Fees: add programme_code & replace global unique(name) with unique(programme_code, name)
ALTER TABLE public.fees
  ADD COLUMN IF NOT EXISTS programme_code TEXT NOT NULL DEFAULT 'IJMB' REFERENCES public.programmes(code);

ALTER TABLE public.fees DROP CONSTRAINT IF EXISTS fees_name_key;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fees_programme_name_key'
  ) THEN
    ALTER TABLE public.fees ADD CONSTRAINT fees_programme_name_key UNIQUE (programme_code, name);
  END IF;
END $$;

DROP POLICY IF EXISTS "Fees are viewable by everyone" ON public.fees;
DROP POLICY IF EXISTS "Public: read fees" ON public.fees;
DROP POLICY IF EXISTS "Fees are updatable by admins only" ON public.fees;
DROP POLICY IF EXISTS "Fees are insertable by admins only" ON public.fees;
DROP POLICY IF EXISTS "Super admins: manage fees" ON public.fees;

CREATE POLICY "Public: read fees"
  ON public.fees FOR SELECT USING (true);

CREATE POLICY "Super admins: manage fees"
  ON public.fees FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('super_admin', 'admin')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('super_admin', 'admin')
    )
  );


-- 5. Centre-programme fee & availability mapping
CREATE TABLE IF NOT EXISTS public.centre_programme_fees (
  id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  centre_id      UUID        NOT NULL REFERENCES public.centres(id) ON DELETE CASCADE,
  programme_code TEXT        NOT NULL REFERENCES public.programmes(code),
  tuition_fee    NUMERIC     NOT NULL DEFAULT 0,
  hostel_fee     NUMERIC     NOT NULL DEFAULT 0,
  active         BOOLEAN     NOT NULL DEFAULT true,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (centre_id, programme_code)
);

ALTER TABLE public.centre_programme_fees ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public: read active centre programme fees" ON public.centre_programme_fees;
DROP POLICY IF EXISTS "Admins: manage centre programme fees" ON public.centre_programme_fees;

CREATE POLICY "Public: read active centre programme fees"
  ON public.centre_programme_fees FOR SELECT
  USING (active = true OR public.is_admin());

CREATE POLICY "Admins: manage centre programme fees"
  ON public.centre_programme_fees FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP TRIGGER IF EXISTS centre_programme_fees_updated_at ON public.centre_programme_fees;
CREATE TRIGGER centre_programme_fees_updated_at
  BEFORE UPDATE ON public.centre_programme_fees
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Backfill IJMB centre fees & availability from existing centres rows
INSERT INTO public.centre_programme_fees (centre_id, programme_code, tuition_fee, hostel_fee, active)
SELECT id, 'IJMB', COALESCE(tuition_fee, 0), COALESCE(hostel_fee, 0), COALESCE(active, true)
FROM public.centres
ON CONFLICT (centre_id, programme_code) DO NOTHING;


-- 6. Subject combinations, sessions, payments, admitted student documents
ALTER TABLE public.subject_combinations
  ADD COLUMN IF NOT EXISTS programme_code TEXT NOT NULL DEFAULT 'IJMB' REFERENCES public.programmes(code);

CREATE INDEX IF NOT EXISTS idx_subject_combinations_programme_active
  ON public.subject_combinations (programme_code, active);

ALTER TABLE public.sessions
  ADD COLUMN IF NOT EXISTS programme_code TEXT REFERENCES public.programmes(code);

ALTER TABLE public.payments
  ADD COLUMN IF NOT EXISTS programme_code TEXT REFERENCES public.programmes(code);

UPDATE public.payments p
SET programme_code = COALESCE(a.programme_code, 'IJMB')
FROM public.applications a
WHERE p.application_id = a.id
  AND p.programme_code IS NULL;

UPDATE public.payments
SET programme_code = 'IJMB'
WHERE programme_code IS NULL;

CREATE INDEX IF NOT EXISTS idx_payments_programme_created_at
  ON public.payments (programme_code, created_at DESC);

ALTER TABLE public.admitted_student_documents
  ADD COLUMN IF NOT EXISTS programme_code TEXT REFERENCES public.programmes(code);

UPDATE public.admitted_student_documents
SET programme_code = 'IJMB'
WHERE programme_code IS NULL
  AND title ILIKE '%ijmb%';

CREATE OR REPLACE FUNCTION public.can_access_admitted_document(requested_storage_path text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.is_admitted_documents_admin() OR EXISTS (
    SELECT 1
    FROM public.admitted_student_documents d
    JOIN public.applications a ON a.user_id = auth.uid()
    WHERE d.storage_path = requested_storage_path
      AND d.is_published = true
      AND a.status IN ('admitted', 'fees_pending', 'active')
      AND (d.programme_code IS NULL OR d.programme_code = a.programme_code)
      AND (d.session_id IS NULL OR d.session_id = a.session_id)
      AND (d.centre_id IS NULL OR d.centre_id = COALESCE(a.assigned_centre_id, a.preferred_centre_id))
  );
$$;

REVOKE ALL ON FUNCTION public.can_access_admitted_document(text) FROM public;
GRANT EXECUTE ON FUNCTION public.can_access_admitted_document(text) TO authenticated;

DROP POLICY IF EXISTS "Admitted students view published documents" ON public.admitted_student_documents;
CREATE POLICY "Admitted students view published documents" ON public.admitted_student_documents
FOR SELECT TO authenticated
USING (
  is_published = true AND EXISTS (
    SELECT 1 FROM public.applications a
    WHERE a.user_id = auth.uid()
      AND a.status IN ('admitted', 'fees_pending', 'active')
      AND (admitted_student_documents.programme_code IS NULL OR admitted_student_documents.programme_code = a.programme_code)
      AND (admitted_student_documents.session_id IS NULL OR admitted_student_documents.session_id = a.session_id)
      AND (
        admitted_student_documents.centre_id IS NULL
        OR admitted_student_documents.centre_id = COALESCE(a.assigned_centre_id, a.preferred_centre_id)
      )
  )
);


-- 7. Update export_payment_records RPC (backward-compatible 4th optional parameter)
DROP FUNCTION IF EXISTS public.export_payment_records(text, date, date);

CREATE OR REPLACE FUNCTION public.export_payment_records(
  period           text DEFAULT 'all',
  start_date       date DEFAULT NULL,
  end_date         date DEFAULT NULL,
  programme_filter text DEFAULT NULL
)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY INVOKER SET search_path = public AS $$
DECLARE
  generated  timestamptz := statement_timestamp();
  today      date := (generated AT TIME ZONE 'Africa/Lagos')::date;
  first_day  date;
  last_day   date;
  norm_prog  text := NULLIF(UPPER(TRIM(COALESCE(programme_filter, ''))), '');
  result     jsonb;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('super_admin', 'coordinator', 'admin')
  ) THEN
    RAISE EXCEPTION 'Admin access required' USING ERRCODE = '42501';
  END IF;

  CASE period
    WHEN 'today' THEN first_day := today; last_day := today;
    WHEN 'week'  THEN first_day := date_trunc('week', today)::date; last_day := today;
    WHEN 'month' THEN first_day := date_trunc('month', today)::date; last_day := today;
    WHEN 'custom' THEN
      IF start_date IS NULL OR end_date IS NULL OR start_date > end_date THEN
        RAISE EXCEPTION 'Choose a valid start and end date';
      END IF;
      first_day := start_date; last_day := end_date;
    WHEN 'all' THEN NULL;
    ELSE RAISE EXCEPTION 'Invalid report period';
  END CASE;

  SELECT jsonb_build_object(
    'generatedAt', generated,
    'startDate', first_day,
    'endDate', last_day,
    'programme', COALESCE(norm_prog, 'ALL'),
    'records', COALESCE(jsonb_agg(jsonb_build_object(
      'id', p.id,
      'studentId', p.user_id,
      'reference', p.reference,
      'programme', COALESCE(p.programme_code, a.programme_code, 'IJMB'),
      'fullName', COALESCE(NULLIF(trim(concat_ws(' ', a.first_name, a.middle_name, a.surname)), ''), NULLIF(pr.full_name, ''), 'Not available'),
      'course', COALESCE(NULLIF(a.intended_course, ''), 'Not available'),
      'intendedCenter', COALESCE(NULLIF(trim(concat_ws(', ', c.name, c.location, c.state)), ''), 'Not available'),
      'amount', p.amount,
      'paymentType', COALESCE(p.metadata->>'payment_type', to_jsonb(p)->>'fee_type', p.type),
      'paymentDate', p.created_at,
      'paymentStatus', p.status,
      'admissionStatus', CASE
        WHEN a.status IN ('admitted', 'fees_pending', 'active') THEN 'Admitted'
        WHEN a.status = 'rejected' THEN 'Not Admitted'
        WHEN a.status IS NULL THEN 'Not available'
        ELSE 'Pending Admission'
      END
    ) ORDER BY p.created_at DESC, p.id), '[]'::jsonb)
  ) INTO result
  FROM public.payments p
  LEFT JOIN public.profiles pr ON pr.id = p.user_id
  LEFT JOIN public.applications a ON a.id = p.application_id
  LEFT JOIN public.centres c ON c.id = a.preferred_centre_id
  WHERE p.created_at <= generated
    AND (first_day IS NULL OR p.created_at >= (first_day::timestamp AT TIME ZONE 'Africa/Lagos'))
    AND (last_day IS NULL OR p.created_at < ((last_day + 1)::timestamp AT TIME ZONE 'Africa/Lagos'))
    AND (norm_prog IS NULL OR norm_prog = 'ALL' OR COALESCE(p.programme_code, a.programme_code, 'IJMB') = norm_prog);

  RETURN result;
END;
$$;

REVOKE ALL ON FUNCTION public.export_payment_records(text, date, date, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.export_payment_records(text, date, date, text) TO authenticated;
