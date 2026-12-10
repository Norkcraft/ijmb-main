export type FeeTypeName =
  | 'form_fee'
  | 'acceptance_fee'
  | 'tuition_fee'
  | 'hostel_fee'
  | 'exam_fee';

export interface ProgrammeFeeRow {
  programme_code?: string | null;
  name: string;
  amount: number | string;
}

export interface CentreProgrammeFeeRow {
  centre_id?: string;
  programme_code?: string | null;
  tuition_fee?: number | string | null;
  hostel_fee?: number | string | null;
  active?: boolean | null;
}

export interface LegacyCentreFeeRow {
  tuition_fee?: number | string | null;
  hostel_fee?: number | string | null;
}

export interface ResolveFeeInput {
  programmeCode: string;
  feeType: FeeTypeName | string;
  programmeFees: ProgrammeFeeRow[];
  centreProgrammeFee?: CentreProgrammeFeeRow | null;
  legacyCentreFee?: LegacyCentreFeeRow | null;
}

function normalizeCode(code: unknown): 'IJMB' | 'JUPEB' {
  return typeof code === 'string' && code.trim().toUpperCase() === 'JUPEB' ? 'JUPEB' : 'IJMB';
}

function positiveAmount(val: unknown): number | null {
  const num = Number(val);
  return Number.isFinite(num) && num > 0 ? num : null;
}

/**
 * Resolves the authoritative Naira amount for a fee given a programme and optional centre.
 * Fails closed (returns null) if no positive fee is configured.
 *
 * CRITICAL ISOLATION RULE:
 * Legacy `centres.tuition_fee` / `centres.hostel_fee` columns are ONLY ever read as a
 * fallback for IJMB when no `centre_programme_fees` row exists. JUPEB never reads legacy
 * `centres` fee columns.
 */
export function resolveFeeAmount(input: ResolveFeeInput): number | null {
  const code = normalizeCode(input.programmeCode);
  const feeType = input.feeType;

  const baseRow = (input.programmeFees || []).find(
    (f) => normalizeCode(f.programme_code || 'IJMB') === code && f.name === feeType
  );
  let amount = positiveAmount(baseRow?.amount);

  if (feeType === 'tuition_fee' || feeType === 'hostel_fee') {
    const cp = input.centreProgrammeFee;
    const cpMatches = cp && (!cp.programme_code || normalizeCode(cp.programme_code) === code);
    if (cpMatches) {
      if (cp.active === false) return null;
      const override = positiveAmount(cp[feeType]);
      if (override !== null) return override;
    } else if (code === 'IJMB' && input.legacyCentreFee) {
      const legacyOverride = positiveAmount(input.legacyCentreFee[feeType]);
      if (legacyOverride !== null) return legacyOverride;
    }
  }

  return amount;
}

/**
 * Server/client async resolver that queries `fees` and `centre_programme_fees`
 * for the exact programme and returns the expected amount in kobo.
 * Throws if no positive fee is configured (never silently falls back to IJMB or hardcoded amounts).
 */
export async function fetchExpectedFeeKobo(
  supabase: any,
  programmeCode: string,
  feeType: FeeTypeName | string,
  centreId?: string | null
): Promise<number> {
  const code = normalizeCode(programmeCode);

  const { data: feeRows, error: feeError } = await supabase
    .from('fees')
    .select('programme_code, name, amount')
    .eq('programme_code', code)
    .eq('name', feeType);

  if (feeError) {
    throw new Error(`Unable to load configured payment amount: ${feeError.message}`);
  }

  let centreProgrammeFee: CentreProgrammeFeeRow | null = null;
  let legacyCentreFee: LegacyCentreFeeRow | null = null;

  if ((feeType === 'tuition_fee' || feeType === 'hostel_fee') && centreId) {
    const { data: cpRow, error: cpError } = await supabase
      .from('centre_programme_fees')
      .select('centre_id, programme_code, tuition_fee, hostel_fee, active')
      .eq('centre_id', centreId)
      .eq('programme_code', code)
      .maybeSingle();

    if (cpError && !String(cpError.message || '').includes('does not exist')) {
      throw new Error(`Unable to load centre fee: ${cpError.message}`);
    }

    if (cpRow) {
      centreProgrammeFee = cpRow;
    } else if (code === 'IJMB') {
      const { data: centreRow, error: centreErr } = await supabase
        .from('centres')
        .select('tuition_fee, hostel_fee')
        .eq('id', centreId)
        .maybeSingle();
      if (centreErr) throw new Error(`Unable to load centre fee: ${centreErr.message}`);
      legacyCentreFee = centreRow;
    }
  }

  const amountNaira = resolveFeeAmount({
    programmeCode: code,
    feeType,
    programmeFees: feeRows || [],
    centreProgrammeFee,
    legacyCentreFee,
  });

  if (amountNaira === null || amountNaira <= 0) {
    throw new Error(`Fee ${feeType} is not configured for ${code}`);
  }

  return Math.round(amountNaira * 100);
}
