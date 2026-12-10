import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LocationPage from '@/pages/LocationPage';
import {
  ALL_IJMB_LOCATION_SLUGS,
  NIGERIA_STATES_BY_SLUG,
  getStateSlugForLocation,
} from '@/data/nigeriaLocations';

export const dynamicParams = true;

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

function formatLocationName(slug: string): string {
  const directState = NIGERIA_STATES_BY_SLUG[slug];
  if (directState) return directState.name;
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export async function generateStaticParams() {
  return ALL_IJMB_LOCATION_SLUGS.map((city) => ({ city }));
}

export async function generateMetadata({ params }: { params: { city: string } }): Promise<Metadata> {
  const slug = (params.city ?? '').toLowerCase();
  const cityName = formatLocationName(slug);
  const stateSlug = getStateSlugForLocation(slug);
  const stateInfo = stateSlug ? NIGERIA_STATES_BY_SLUG[stateSlug] : undefined;

  return {
    title: `IJMB in ${cityName} ${YEAR} – Accredited Study Centres & Registration`,
    description: stateInfo
      ? `Register for IJMB in ${cityName}, ${stateInfo.stateFullName} for ${YEAR}. Gain Direct Entry into 200 Level at ${stateInfo.universities[0]} and universities nationwide without UTME.`
      : `Find accredited IJMB study centres in ${cityName}. Register for IJMB ${YEAR}, gain direct entry into 200 level without UTME. Fees, requirements and how to apply in ${cityName}.`,
    keywords: [
      `IJMB in ${cityName}`,
      `IJMB centres in ${cityName}`,
      `IJMB ${cityName}`,
      `register IJMB ${cityName}`,
      `IJMB ${yr} ${cityName}`,
      `direct entry ${cityName}`,
    ],
    // Canonical always points to the user-facing /ijmb-in-{city} URL
    alternates: { canonical: `https://www.ijmb.info/ijmb-in-${slug}` },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    },
    openGraph: {
      title: `IJMB in ${cityName} ${YEAR} – Accredited Centres & Registration`,
      description: `Accredited IJMB study centres serving ${cityName}. Register online for ${YEAR} session and gain direct entry into 200 level.`,
      url: `https://www.ijmb.info/ijmb-in-${slug}`,
      images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: `IJMB in ${cityName}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `IJMB in ${cityName} ${YEAR}`,
      description: `Register for IJMB in ${cityName}. Direct entry 200 level without UTME.`,
      images: ['https://www.ijmb.info/ijmb-logo.jpeg'],
    },
  };
}

const validCities = new Set(ALL_IJMB_LOCATION_SLUGS);

export default function CityLocationPage({ params }: { params: { city: string } }) {
  const city = (params.city ?? '').toLowerCase();
  if (!validCities.has(city)) notFound();
  return <LocationPage city={city} />;
}
