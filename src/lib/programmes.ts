export type ProgrammeCode = 'IJMB' | 'JUPEB';

export const PROGRAMME_CODES = ['IJMB', 'JUPEB'] as const;
export const DEFAULT_PROGRAMME: ProgrammeCode = 'IJMB';

export interface ProgrammeMeta {
  code: ProgrammeCode;
  name: string;
  shortName: string;
  fullName: string;
  awardTitle: string;
  duration: string;
  appNumberPrefix: string;
  /**
   * Relative path under /public.
   * When the dedicated JUPEB logo is ready, place it in /public (e.g. '/jupeb-logo.png')
   * and update JUPEB.logoPath & JUPEB.logoUrl below.
   */
  logoPath: string;
  logoUrl: string;
  registrationHref: string;
  feesHref: string;
  centresHref: string;
  requirementsHref: string;
  badgeClass: string;
  accentBgClass: string;
  summary: string;
  highlights: string[];
}

export const PROGRAMME_META: Record<ProgrammeCode, ProgrammeMeta> = {
  IJMB: {
    code: 'IJMB',
    name: 'IJMB',
    shortName: 'IJMB',
    fullName: 'Interim Joint Matriculation Board',
    awardTitle: 'IJMB Advanced Level Certificate',
    duration: '1 Academic Year',
    appNumberPrefix: 'IJMB',
    logoPath: '/ijmb-logo.jpeg',
    logoUrl: 'https://www.ijmb.info/ijmb-logo.jpeg',
    registrationHref: '/ijmb-registration',
    feesHref: '/ijmb-fees',
    centresHref: '/ijmb-centres-in-nigeria',
    requirementsHref: '/ijmb-admission-requirements',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    accentBgClass: 'bg-emerald-700',
    summary: 'Moderated by ABU Zaria for 200-level Direct Entry across Nigerian universities.',
    highlights: [
      'Direct Entry into 200 Level without UTME',
      'Accredited study centres across 10+ states',
      'Recognised by over 200 Nigerian universities',
    ],
  },
  JUPEB: {
    code: 'JUPEB',
    name: 'JUPEB',
    shortName: 'JUPEB',
    fullName: 'Joint Universities Preliminary Examinations Board',
    awardTitle: 'JUPEB Advanced Level Certificate',
    duration: '1 Academic Year',
    appNumberPrefix: 'JUPEB',
    // Swap to '/jupeb-logo.png' once the JUPEB logo asset is provided
    logoPath: '/ijmb-logo.jpeg',
    // Swap to 'https://www.ijmb.info/jupeb-logo.png' once the JUPEB logo asset is provided
    logoUrl: 'https://www.ijmb.info/ijmb-logo.jpeg',
    registrationHref: '/jupeb-registration',
    feesHref: '/jupeb-fees',
    centresHref: '/jupeb-centres-in-nigeria',
    requirementsHref: '/jupeb-admission-requirements',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    accentBgClass: 'bg-indigo-700',
    summary: 'National A-Level programme across all 36 states & FCT for 200-level Direct Entry.',
    highlights: [
      'Direct Entry into 200 Level without UTME',
      'Study centres available across all 36 states & FCT',
      'Accepted by federal, state, and private universities',
    ],
  },
};

export function parseProgrammeParam(value: unknown): ProgrammeCode | null {
  if (typeof value !== 'string') return null;
  const upper = value.trim().toUpperCase();
  if (upper === 'IJMB' || upper === 'JUPEB') return upper;
  return null;
}

export function normalizeProgrammeCode(
  value: unknown,
  fallback: ProgrammeCode = DEFAULT_PROGRAMME
): ProgrammeCode {
  return parseProgrammeParam(value) ?? fallback;
}

export function getProgrammeMeta(value: unknown): ProgrammeMeta {
  return PROGRAMME_META[normalizeProgrammeCode(value)];
}
