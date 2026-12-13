import type { Metadata } from 'next';
import IjmbVsJupeb from '@/pages/IjmbVsJupeb';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `IJMB vs JUPEB ${YEAR} – Fees, Centres, Acceptance & Which Is Better`,
  description: `Compare IJMB vs JUPEB side by side for ${YEAR}: ABU vs UNILAG moderation, form fees (₦10,000 vs ₦20,000), 36-state centres, and Direct Entry cut-offs.`,
  keywords: [
    'IJMB vs JUPEB',
    'difference between IJMB and JUPEB',
    'IJMB or JUPEB which is better',
    'IJMB vs JUPEB fees 2026',
    'universities accepting IJMB and JUPEB',
  ],
  alternates: { canonical: 'https://www.ijmb.info/ijmb-vs-jupeb' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  openGraph: {
    title: `IJMB vs JUPEB ${YEAR} – Complete Comparison Guide`,
    description: 'Fees, centres across 36 states, accepting universities, and how to pick between IJMB and JUPEB.',
    url: 'https://www.ijmb.info/ijmb-vs-jupeb',
    images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: 'IJMB vs JUPEB' }],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: `IJMB vs JUPEB Comparison ${YEAR}`,
      url: 'https://www.ijmb.info/ijmb-vs-jupeb',
      description: 'Side-by-side comparison of IJMB and JUPEB A-Level Direct Entry programmes in Nigeria.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ijmb.info' },
          { '@type': 'ListItem', position: 2, name: 'IJMB vs JUPEB', item: 'https://www.ijmb.info/ijmb-vs-jupeb' },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Does UNILAG accept IJMB or only JUPEB?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'UNILAG is a founding member of JUPEB and strongly favours JUPEB for Direct Entry admissions into Medicine, Law, Engineering, and Management courses.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which is cheaper between IJMB and JUPEB?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'On our portal, the IJMB registration form fee is ₦10,000 and the JUPEB registration form fee is ₦20,000 across all 36 states + FCT. Full centre tuition and optional hostel schedules are provided upon admission or via support@ijmb.info.',
          },
        },
      ],
    },
  ],
};

export default function IjmbVsJupebPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IjmbVsJupeb />
    </>
  );
}
