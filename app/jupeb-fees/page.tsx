import type { Metadata } from 'next';
import JupebFees from '@/pages/JupebFees';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Fees in Nigeria ${YEAR} – Form, Acceptance, Tuition & Hostel`,
  description: `JUPEB registration form is ₦20,000, acceptance fee ₦30,000, tuition ₦500,000, hostel ₦150,000, and exam fee ₦50,000 for ${YEAR}.`,
  keywords: [
    'JUPEB fees in Nigeria',
    'JUPEB form price 2026',
    'JUPEB school fees',
    'JUPEB tuition and hostel fee',
  ],
  alternates: { canonical: 'https://www.ijmb.info/jupeb-fees' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  openGraph: {
    title: `JUPEB Fees in Nigeria ${YEAR} – Complete Fee Breakdown`,
    description: `Form fee ₦20,000, Acceptance ₦30,000, Tuition ₦500,000, Hostel ₦150,000, Exam ₦50,000.`,
    url: 'https://www.ijmb.info/jupeb-fees',
    images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: `JUPEB Fees ${YEAR}` }],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: `JUPEB Fees in Nigeria ${YEAR}`,
  url: 'https://www.ijmb.info/jupeb-fees',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ijmb.info' },
      { '@type': 'ListItem', position: 2, name: 'JUPEB Fees', item: 'https://www.ijmb.info/jupeb-fees' },
    ],
  },
};

export default function JupebFeesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <JupebFees />
    </>
  );
}
