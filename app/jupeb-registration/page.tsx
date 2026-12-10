import type { Metadata } from 'next';
import JupebRegistration from '@/pages/JupebRegistration';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Registration Form ${YEAR} – Apply Online Now`,
  description: `Register for JUPEB ${YEAR} online. Study centres across all 36 states and FCT Abuja. Form fee ₦20,000. Gain Direct Entry into 200 level without UTME.`,
  alternates: { canonical: 'https://www.ijmb.info/jupeb-registration' },
};

export default function JupebRegistrationPage() {
  return <JupebRegistration />;
}
