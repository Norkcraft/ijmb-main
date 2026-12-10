import type { Metadata } from 'next';
import JupebUniversities from '@/pages/JupebUniversities';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  title: `List of Universities Accepting JUPEB in Nigeria ${YEAR} – Direct Entry`,
  description: `Full list of federal, state, and private universities accepting JUPEB for 200-level Direct Entry admission in Nigeria (${YEAR}). Check point cut-offs and JAMB DE rules.`,
  keywords: [
    'universities accepting JUPEB',
    'list of universities accepting JUPEB in Nigeria',
    'does UNILAG accept JUPEB',
    'does OAU accept JUPEB',
    'JUPEB direct entry universities 2026',
  ],
  alternates: { canonical: 'https://www.ijmb.info/universities-accepting-jupeb' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  openGraph: {
    title: `Universities Accepting JUPEB in Nigeria ${YEAR}`,
    description: 'Federal, state, and private Nigerian universities accepting JUPEB Direct Entry into 200 Level.',
    url: 'https://www.ijmb.info/universities-accepting-jupeb',
    images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: 'Universities Accepting JUPEB' }],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: `Universities Accepting JUPEB in Nigeria ${YEAR}`,
      url: 'https://www.ijmb.info/universities-accepting-jupeb',
      description: 'Directory of Nigerian federal, state, and private universities accepting JUPEB Direct Entry.',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ijmb.info' },
          { '@type': 'ListItem', position: 2, name: 'Universities Accepting JUPEB', item: 'https://www.ijmb.info/universities-accepting-jupeb' },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How many Nigerian universities accept JUPEB for Direct Entry?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Over 70% of federal, state, and private universities in Nigeria accept JUPEB for 200-level Direct Entry admission, including UNILAG, OAU, UNN, UNIBEN, UNIPORT, LASU, DELSU, and Babcock University.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does the JUPEB 16-point grading system work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Grades carry 5 points (A), 4 (B), 3 (C), 2 (D), 1 (E), and 0 (F) per subject, plus a +1 bonus point for passing all three subjects without F (maximum 16 points).',
          },
        },
      ],
    },
  ],
};

export default function JupebUniversitiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <JupebUniversities />
    </>
  );
}
