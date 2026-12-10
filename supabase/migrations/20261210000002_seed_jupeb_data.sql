-- =================================================================
-- PART B: SEED JUPEB FEES, CENTRES (ALL 36 STATES + FCT), COMBOS & ACTIVATE
-- CRITICAL: Run ONLY AFTER deploying the updated application code.
-- =================================================================

-- 1. Seed JUPEB fee amounts (independently configurable from IJMB)
INSERT INTO public.fees (programme_code, name, amount, description) VALUES
  ('JUPEB', 'form_fee',       20000,  'JUPEB application form processing fee'),
  ('JUPEB', 'acceptance_fee', 30000,  'JUPEB acceptance fee upon admission'),
  ('JUPEB', 'tuition_fee',    500000, 'JUPEB full tuition fee for one academic session'),
  ('JUPEB', 'hostel_fee',     150000, 'JUPEB hostel accommodation fee per session'),
  ('JUPEB', 'exam_fee',       50000,  'JUPEB examination fee')
ON CONFLICT (programme_code, name) DO UPDATE SET
  amount = EXCLUDED.amount,
  description = EXCLUDED.description,
  updated_at = NOW();


-- 2. Add the remaining 27 Nigerian states as JUPEB study centres
--    (Existing 10 IJMB centres remain untouched for IJMB and also offer JUPEB)
WITH desired_centres(name, state, location) AS (
  VALUES
    ('Umuahia',      'Abia',        'Umuahia'),
    ('Yola',         'Adamawa',     'Yola'),
    ('Uyo',          'Akwa Ibom',   'Uyo'),
    ('Bauchi',       'Bauchi',      'Bauchi'),
    ('Yenagoa',      'Bayelsa',     'Yenagoa'),
    ('Makurdi',      'Benue',       'Makurdi'),
    ('Maiduguri',    'Borno',       'Maiduguri'),
    ('Calabar',      'Cross River', 'Calabar'),
    ('Abakaliki',    'Ebonyi',      'Abakaliki'),
    ('Benin City',   'Edo',         'Benin City'),
    ('Enugu',        'Enugu',       'Enugu'),
    ('Gombe',        'Gombe',       'Gombe'),
    ('Owerri',       'Imo',         'Owerri'),
    ('Dutse',        'Jigawa',      'Dutse'),
    ('Kaduna',       'Kaduna',      'Kaduna'),
    ('Kano',         'Kano',        'Kano'),
    ('Katsina',      'Katsina',     'Katsina'),
    ('Birnin Kebbi', 'Kebbi',       'Birnin Kebbi'),
    ('Lokoja',       'Kogi',        'Lokoja'),
    ('Lafia',        'Nasarawa',    'Lafia'),
    ('Minna',        'Niger',       'Minna'),
    ('Akure',        'Ondo',        'Akure'),
    ('Port Harcourt','Rivers',      'Port Harcourt'),
    ('Sokoto',       'Sokoto',      'Sokoto'),
    ('Jalingo',      'Taraba',      'Jalingo'),
    ('Damaturu',     'Yobe',        'Damaturu'),
    ('Gusau',        'Zamfara',     'Gusau')
)
INSERT INTO public.centres (name, state, location, tuition_fee, hostel_fee, active)
SELECT d.name, d.state, d.location, 0, 0, true
FROM desired_centres d
WHERE NOT EXISTS (
  SELECT 1 FROM public.centres c WHERE LOWER(c.state) = LOWER(d.state)
);


-- 3. Configure centre_programme_fees for all 37 centres:
--    - All 37 centres active for JUPEB at 500,000 tuition / 150,000 hostel
INSERT INTO public.centre_programme_fees (centre_id, programme_code, tuition_fee, hostel_fee, active)
SELECT c.id, 'JUPEB', 500000, 150000, true
FROM public.centres c
ON CONFLICT (centre_id, programme_code) DO UPDATE SET
  tuition_fee = EXCLUDED.tuition_fee,
  hostel_fee  = EXCLUDED.hostel_fee,
  active      = EXCLUDED.active,
  updated_at  = NOW();

--    - Ensure the newly added 27 states are marked INACTIVE for IJMB
--      (existing 10 IJMB centres already have active IJMB rows from Part A backfill)
INSERT INTO public.centre_programme_fees (centre_id, programme_code, tuition_fee, hostel_fee, active)
SELECT c.id, 'IJMB', 0, 0, false
FROM public.centres c
ON CONFLICT (centre_id, programme_code) DO NOTHING;


-- 4. Clone the distinct active IJMB subject combinations for JUPEB
INSERT INTO public.subject_combinations (
  name, track, subject1, subject2, subject3, active, programme_code
)
SELECT DISTINCT ON (sc.name)
  sc.name, sc.track, sc.subject1, sc.subject2, sc.subject3, true, 'JUPEB'
FROM public.subject_combinations sc
WHERE sc.programme_code = 'IJMB'
  AND sc.active = true
  AND NOT EXISTS (
    SELECT 1 FROM public.subject_combinations existing
    WHERE existing.programme_code = 'JUPEB'
      AND existing.name = sc.name
  )
ORDER BY sc.name, sc.created_at ASC;


-- 5. Activate JUPEB programme
UPDATE public.programmes
SET active = true, updated_at = NOW()
WHERE code = 'JUPEB';
