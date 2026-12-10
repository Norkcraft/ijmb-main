import type { Metadata } from 'next';
import Blog from '@/pages/Blog';

export const metadata: Metadata = {
  title: 'IJMB & JUPEB Blog – Admission Guides, Fees, Centres & Direct Entry 2026',
  description:
    'Expert guides for IJMB and JUPEB in Nigeria: registration steps, fee breakdowns, 36-state centres, grading points, accepting universities, and JAMB Direct Entry.',
  keywords: [
    'IJMB blog',
    'JUPEB blog',
    'IJMB news 2026',
    'JUPEB registration guide 2026',
    'direct entry admission guide Nigeria',
    'IJMB vs JUPEB',
  ],
  alternates: { canonical: 'https://www.ijmb.info/blog' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  openGraph: {
    title: 'IJMB & JUPEB Blog – Guides, Fees & Direct Entry Updates 2026',
    description: 'IJMB & JUPEB registration guides, fee breakdowns, 36-state centres and university admission tips.',
    url: 'https://www.ijmb.info/blog',
    images: [{ url: 'https://www.ijmb.info/ijmb-logo.jpeg', width: 400, height: 400, alt: 'IJMB & JUPEB Blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IJMB & JUPEB Blog 2026 – Guides & Admission Updates',
    description: 'Latest IJMB & JUPEB guides, fees and Direct Entry university admission tips.',
    images: ['https://www.ijmb.info/ijmb-logo.jpeg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'IJMB & JUPEB Info Blog',
  url: 'https://www.ijmb.info/blog',
  description: 'IJMB and JUPEB registration guides, admission news and direct entry tips for Nigerian students.',
  publisher: {
    '@type': 'Organization',
    name: 'IJMB Info',
    logo: { '@type': 'ImageObject', url: 'https://www.ijmb.info/ijmb-logo.jpeg' },
  },
};

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Blog />
    </>
  );
}
