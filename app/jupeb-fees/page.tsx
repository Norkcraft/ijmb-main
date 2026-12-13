import type { Metadata } from 'next';
import JupebFees from '@/pages/JupebFees';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Registration Form Fee ${YEAR} – How to Apply`,
  description: `JUPEB registration form fee is ₦20,000 for the ${YEAR} academic session across all 36 states & FCT. Start your application online and contact support@ijmb.info for full centre fee details.`,
  keywords: [
    'JUPEB fees in Nigeria',
    'JUPEB form price 2026',
    'JUPEB school fees',
    'JUPEB tuition and hostel fee',
  ],
  alternates: { canonical: 'https://www.ijmb.info/jupeb-fees' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  openGraph: {
    title: `JUPEB Registration Form Fee ${YEAR} – How to Apply`,
    description: 'JUPEB registration form fee is ₦20,000. Contact support@ijmb.info or check your student dashboard after admission for full programme fee details.',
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
