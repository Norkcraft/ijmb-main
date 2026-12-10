import type { Metadata } from 'next';
import JupebFees from '@/pages/JupebFees';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Fees in Nigeria ${YEAR} – Complete Fee Breakdown`,
  description: `JUPEB registration form is ₦20,000, acceptance fee ₦30,000, tuition ₦500,000, hostel ₦150,000, and exam fee ₦50,000 for ${YEAR}.`,
  alternates: { canonical: 'https://www.ijmb.info/jupeb-fees' },
};

export default function JupebFeesPage() {
  return <JupebFees />;
}
