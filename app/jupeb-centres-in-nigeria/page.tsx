import type { Metadata } from 'next';
import JupebCentres from '@/pages/JupebCentres';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Study Centres in Nigeria ${YEAR} – All 36 States & FCT`,
  description: `Locate JUPEB study centres across all 36 states of Nigeria and FCT Abuja for ${YEAR}. Browse state-by-state guides and register online for 200-level Direct Entry.`,
  keywords: [
    'JUPEB study centres in Nigeria',
    'JUPEB centres in all 36 states',
    'JUPEB centres in Lagos',
    'JUPEB centres in Abuja',
    'JUPEB centres in Port Harcourt Enugu',
  ],
  alternates: { canonical: 'https://www.ijmb.info/jupeb-centres-in-nigeria' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  openGraph: {
    title: `JUPEB Study Centres in Nigeria ${YEAR} – All 36 States & FCT`,
    description: `Nationwide JUPEB study centre directory across all 36 states of Nigeria and FCT Abuja.`,
    url: 'https://www.ijmb.info/jupeb-centres-in-nigeria',
    images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: 'JUPEB Study Centres in Nigeria' }],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: `JUPEB Study Centres in Nigeria ${YEAR}`,
  url: 'https://www.ijmb.info/jupeb-centres-in-nigeria',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ijmb.info' },
      { '@type': 'ListItem', position: 2, name: 'JUPEB Study Centres', item: 'https://www.ijmb.info/jupeb-centres-in-nigeria' },
    ],
  },
};

export default function JupebCentresPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <JupebCentres />
    </>
  );
}
