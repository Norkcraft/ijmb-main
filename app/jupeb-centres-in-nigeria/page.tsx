import type { Metadata } from 'next';
import JupebCentres from '@/pages/JupebCentres';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Study Centres in Nigeria ${YEAR} – All 36 States & FCT`,
  description: `Locate JUPEB study centres across all 36 states of Nigeria and FCT Abuja for ${YEAR}. Register online for 200-level Direct Entry.`,
  alternates: { canonical: 'https://www.ijmb.info/jupeb-centres-in-nigeria' },
};

export default function JupebCentresPage() {
  return <JupebCentres />;
}
