import type { Metadata } from 'next';
import JupebRegistration from '@/pages/JupebRegistration';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `JUPEB Registration Form ${YEAR} – Apply Online Now | IJMB Info`,
  description: `Register for JUPEB ${YEAR} online. Study centres across all 36 states and FCT Abuja. Form fee ₦20,000. Gain Direct Entry into 200 level without UTME.`,
  keywords: [
    `JUPEB registration ${yr}`,
    'JUPEB form 2026 2027',
    'register for JUPEB online Nigeria',
    'JUPEB Direct Entry portal',
    'JUPEB 36 states centres',
  ],
  alternates: { canonical: 'https://www.ijmb.info/jupeb-registration' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  openGraph: {
    title: `JUPEB Registration Form ${YEAR} – Apply Online Now`,
    description: `Register for JUPEB ${YEAR} across all 36 states + FCT and gain 200-level Direct Entry without UTME. Form fee ₦20,000.`,
    url: 'https://www.ijmb.info/jupeb-registration',
    images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: `JUPEB Registration Form ${YEAR}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `JUPEB Registration Form ${YEAR}`,
    description: 'Register for JUPEB online across all 36 states + FCT Abuja. Form fee ₦20,000.',
    images: ['https://www.ijmb.info/ijmb-logo.jpeg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: `JUPEB Registration Form ${YEAR}`,
      url: 'https://www.ijmb.info/jupeb-registration',
      description: `Online registration form for the JUPEB A-Level Direct Entry programme (${YEAR}).`,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ijmb.info' },
          { '@type': 'ListItem', position: 2, name: 'JUPEB Registration', item: 'https://www.ijmb.info/jupeb-registration' },
        ],
      },
    },
    {
      '@type': 'Offer',
      name: `JUPEB Registration Form ${YEAR}`,
      description: 'Online JUPEB A-Level application form with study centres across all 36 Nigerian states and FCT Abuja.',
      price: '20000',
      priceCurrency: 'NGN',
      availability: 'https://schema.org/InStock',
      url: 'https://www.ijmb.info/jupeb-registration',
    },
  ],
};

export default function JupebRegistrationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <JupebRegistration />
    </>
  );
}
