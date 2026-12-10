import type { Metadata } from 'next';
import JupebRequirements from '@/pages/JupebRequirements';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Admission Requirements ${YEAR} – O-Level Credits, Subjects & Eligibility`,
  description: `Learn the JUPEB admission requirements for ${YEAR}: 5 O-Level credits including English & Mathematics, awaiting result policy, 8 subject tracks, and Direct Entry eligibility.`,
  keywords: [
    'JUPEB admission requirements',
    'JUPEB eligibility Nigeria',
    'JUPEB subject combinations',
    'can I do JUPEB with awaiting result',
  ],
  alternates: { canonical: 'https://www.ijmb.info/jupeb-admission-requirements' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  openGraph: {
    title: `JUPEB Admission Requirements ${YEAR}`,
    description: `Eligibility criteria, O-Level credit requirements, awaiting result policy, and 3-subject combinations for JUPEB ${YEAR}.`,
    url: 'https://www.ijmb.info/jupeb-admission-requirements',
    images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: 'JUPEB Admission Requirements' }],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: `JUPEB Admission Requirements ${YEAR}`,
  url: 'https://www.ijmb.info/jupeb-admission-requirements',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ijmb.info' },
      { '@type': 'ListItem', position: 2, name: 'JUPEB Requirements', item: 'https://www.ijmb.info/jupeb-admission-requirements' },
    ],
  },
};

export default function JupebRequirementsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <JupebRequirements />
    </>
  );
}
