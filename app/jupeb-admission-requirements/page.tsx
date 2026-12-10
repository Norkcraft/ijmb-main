import type { Metadata } from 'next';
import JupebRequirements from '@/pages/JupebRequirements';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Admission Requirements ${YEAR} – Eligibility & Subjects`,
  description: `Learn the JUPEB admission requirements for ${YEAR}: 5 O-Level credits including English & Mathematics, subject combinations, and Direct Entry eligibility.`,
  alternates: { canonical: 'https://www.ijmb.info/jupeb-admission-requirements' },
};

export default function JupebRequirementsPage() {
  return <JupebRequirements />;
}
