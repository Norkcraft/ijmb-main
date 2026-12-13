import type { Metadata } from 'next';
import { Manrope, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import AppShell from '@/components/AppShell';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ijmb.info'),
  title: {
    default: `IJMB & JUPEB Registration Nigeria ${YEAR} – 200 Level Admission Without UTME`,
    template: '%s | IJMB & JUPEB Info',
  },
  description: `Register for IJMB or JUPEB programmes in Nigeria. Gain Direct Entry admission into 200 level without UTME. Apply for the ${YEAR} session now. Accepted by 200+ universities.`,
  keywords: ['IJMB registration', 'JUPEB registration', 'IJMB and JUPEB', 'direct entry admission', '200 level without UTME', 'IJMB Nigeria', 'JUPEB Nigeria'],
  icons: {
    icon: [
      { url: '/ijmb-logo.jpeg', type: 'image/jpeg' },
    ],
    shortcut: '/ijmb-logo.jpeg',
    apple: '/ijmb-logo.jpeg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://www.ijmb.info',
    siteName: 'IJMB & JUPEB Info',
    images: [{ url: '/ijmb-logo.jpeg', width: 400, height: 400, alt: 'IJMB & JUPEB Direct Entry Portal Nigeria' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ijmbinfo',
    images: ['/ijmb-logo.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable}`}>
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
