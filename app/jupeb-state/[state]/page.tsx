import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JupebLocationPage from '@/pages/JupebLocationPage';
import { ALL_STATE_SLUGS, NIGERIA_STATES_BY_SLUG } from '@/data/nigeriaLocations';

export const dynamicParams = true;

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export async function generateStaticParams() {
  return ALL_STATE_SLUGS.map((state) => ({ state }));
}

export async function generateMetadata({
  params,
}: {
  params: { state: string };
}): Promise<Metadata> {
  const slug = (params.state ?? '').toLowerCase();
  const stateInfo = NIGERIA_STATES_BY_SLUG[slug];
  if (!stateInfo) {
    return { title: 'JUPEB State Centre Not Found', robots: { index: false, follow: false } };
  }

  return {
    title: `JUPEB in ${stateInfo.name} ${YEAR} – ${stateInfo.capital} Study Centre, Fees & Registration`,
    description: `Register for JUPEB in ${stateInfo.name} (${stateInfo.capital}) for the ${YEAR} session. Form fee ₦20,000, tuition ₦500,000, and 200-level Direct Entry without UTME.`,
    keywords: [
      `JUPEB in ${stateInfo.name}`,
      `JUPEB ${stateInfo.capital}`,
      `JUPEB centres in ${stateInfo.name}`,
      `register JUPEB ${stateInfo.name}`,
      `JUPEB form ${stateInfo.name} ${yr}`,
      `Direct Entry ${stateInfo.name}`,
    ],
    alternates: { canonical: `https://www.ijmb.info/jupeb-in-${slug}` },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    },
    openGraph: {
      title: `JUPEB in ${stateInfo.name} ${YEAR} – Study Centre & Registration`,
      description: `Accredited JUPEB preparation in ${stateInfo.capital}, ${stateInfo.name}. Gain 200-level Direct Entry without UTME.`,
      url: `https://www.ijmb.info/jupeb-in-${slug}`,
      images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: `JUPEB in ${stateInfo.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `JUPEB in ${stateInfo.name} ${YEAR}`,
      description: `Apply for JUPEB in ${stateInfo.name} (${stateInfo.capital}). 200-level Direct Entry without UTME.`,
      images: ['https://www.ijmb.info/ijmb-logo.jpeg'],
    },
  };
}

export default function JupebStateRoutePage({ params }: { params: { state: string } }) {
  const slug = (params.state ?? '').toLowerCase();
  const stateInfo = NIGERIA_STATES_BY_SLUG[slug];
  if (!stateInfo) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        name: `JUPEB A-Level Direct Entry Programme in ${stateInfo.name} (${YEAR})`,
        description: `Nine-month JUPEB Advanced Level Direct Entry preparation in ${stateInfo.capital}, ${stateInfo.stateFullName}, qualifying students for 200-level Nigerian university admission.`,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'Dynamic College of Advanced Studies (IJMB & JUPEB Portal)',
          url: 'https://www.ijmb.info',
        },
        url: `https://www.ijmb.info/jupeb-in-${slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ijmb.info' },
          { '@type': 'ListItem', position: 2, name: 'JUPEB Centres', item: 'https://www.ijmb.info/jupeb-centres-in-nigeria' },
          { '@type': 'ListItem', position: 3, name: `JUPEB in ${stateInfo.name}`, item: `https://www.ijmb.info/jupeb-in-${slug}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `How much is the JUPEB registration form in ${stateInfo.name}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `The JUPEB online application form fee in ${stateInfo.name} is ₦20,000 for ${YEAR}. Acceptance is ₦30,000, tuition is ₦500,000, optional hostel is ₦150,000, and exam fee is ₦50,000.`,
            },
          },
          {
            '@type': 'Question',
            name: `Which universities accept JUPEB in and around ${stateInfo.name}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Candidates from ${stateInfo.name} target ${stateInfo.universities.slice(0, 3).join(', ')} alongside over 80+ federal, state, and private universities across Nigeria.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <JupebLocationPage stateSlug={slug} />
    </>
  );
}
