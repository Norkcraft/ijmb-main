import type { Metadata } from 'next';
import Index from '@/pages/Index';

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const faqs = [
  { question: "What are IJMB and JUPEB?", answer: "IJMB (Interim Joint Matriculation Board, administered by ABU Zaria) and JUPEB (Joint Universities Preliminary Examinations Board) are nationally recognised A-Level programmes that qualify candidates for Direct Entry admission into 200 level of Nigerian universities without writing UTME." },
  { question: "Are IJMB and JUPEB recognised by Nigerian universities?", answer: "Yes. Both IJMB and JUPEB are recognised by the Federal Government of Nigeria and accepted by over 200 federal, state, and private universities for Direct Entry admission." },
  { question: "Who can register for IJMB or JUPEB?", answer: "Any candidate with at least 5 O-Level credits (WAEC, NECO, or NABTEB) including English Language and Mathematics can register. Awaiting O-Level result candidates may also apply." },
  { question: "How long are the IJMB and JUPEB programmes?", answer: "Both IJMB and JUPEB run for approximately 9 months (one academic session). After completion, candidates sit for the national A-Level examinations." },
  { question: "Do I need JAMB UTME for IJMB or JUPEB?", answer: "You do not need to write UTME to register for IJMB or JUPEB. After passing your A-Level exams, you only obtain a JAMB Direct Entry form to process university admission." },
  { question: "How much are IJMB and JUPEB fees?", answer: "For IJMB: form fee is ₦10,000, acceptance is ₦30,000, and tuition is ₦350,000. For JUPEB: form fee is ₦20,000, acceptance is ₦30,000, and standard tuition is ₦500,000. Optional hostel accommodation is ₦150,000 per session." },
  { question: "Can I use IJMB or JUPEB for Medicine or Law?", answer: "Yes. Nigerian universities accept IJMB and JUPEB for Medicine, Law, Engineering, Pharmacy, and other competitive courses." },
  { question: "What is the difference between IJMB and JUPEB?", answer: "IJMB is moderated by Ahmadu Bello University (ABU) Zaria while JUPEB is coordinated by the Joint Universities Preliminary Examinations Board nationwide across all 36 states and FCT. Both lead to 200-level Direct Entry admission." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://www.ijmb.info/#organization",
      name: "IJMB & JUPEB Info – Nigeria Direct Entry Portal",
      url: "https://www.ijmb.info",
      logo: {
        "@type": "ImageObject",
        url: "https://www.ijmb.info/ijmb-logo.jpeg",
        width: 400,
        height: 400,
      },
      description: "Nigeria's unified IJMB and JUPEB registration and information portal. Register for IJMB or JUPEB A-Level programmes and gain Direct Entry admission into 200 level without UTME.",
      address: {
        "@type": "PostalAddress",
        addressCountry: "NG",
        addressRegion: "Nigeria",
      },
      sameAs: [
        "https://facebook.com/ijmbinfo",
        "https://twitter.com/ijmbinfo",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.ijmb.info/#website",
      name: "IJMB & JUPEB Info",
      url: "https://www.ijmb.info",
      publisher: { "@id": "https://www.ijmb.info/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://www.ijmb.info/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://www.ijmb.info/#webpage",
      url: "https://www.ijmb.info",
      name: `IJMB & JUPEB Registration ${YEAR} Nigeria – Direct Entry 200 Level Without UTME`,
      description: "Register for IJMB or JUPEB programmes in Nigeria and gain Direct Entry admission into 200 level without UTME. Accepted by 200+ universities nationwide.",
      isPartOf: { "@id": "https://www.ijmb.info/#website" },
      about: { "@id": "https://www.ijmb.info/#organization" },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.ijmb.info" },
        ],
      },
    },
    {
      "@type": "Course",
      name: `IJMB A-Level Programme ${YEAR}`,
      description: "The Interim Joint Matriculation Board (IJMB) is a 9-month Advanced Level programme run by Ahmadu Bello University Zaria. It qualifies students for direct entry into 200 level at over 200 Nigerian universities without UTME.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Ahmadu Bello University, Zaria",
        url: "https://abu.edu.ng",
      },
      offers: {
        "@type": "Offer",
        price: "10000",
        priceCurrency: "NGN",
        availability: "https://schema.org/InStock",
        url: "https://www.ijmb.info/register?programme=ijmb",
        validFrom: "2026-01-01",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        courseWorkload: "PT9M",
        location: {
          "@type": "Place",
          name: "IJMB Accredited Study Centres",
          address: { "@type": "PostalAddress", addressCountry: "NG" },
        },
      },
    },
    {
      "@type": "Course",
      name: `JUPEB A-Level Programme ${YEAR}`,
      description: "The Joint Universities Preliminary Examinations Board (JUPEB) is a 9-month nationally recognised Advanced Level programme with study centres across all 36 states & FCT Abuja for 200-level Direct Entry university admission without UTME.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Joint Universities Preliminary Examinations Board (JUPEB)",
        url: "https://www.ijmb.info/jupeb-registration",
      },
      offers: {
        "@type": "Offer",
        price: "20000",
        priceCurrency: "NGN",
        availability: "https://schema.org/InStock",
        url: "https://www.ijmb.info/register?programme=jupeb",
        validFrom: "2026-01-01",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        courseWorkload: "PT9M",
        location: {
          "@type": "Place",
          name: "JUPEB Study Centres (All 36 States & FCT Abuja)",
          address: { "@type": "PostalAddress", addressCountry: "NG" },
        },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: `IJMB & JUPEB Registration ${YEAR} Nigeria | Direct Entry 200 Level Without UTME`,
  description:
    `Register for IJMB or JUPEB ${YEAR} in Nigeria. Gain Direct Entry admission into 200 level without UTME. Accepted by 200+ federal, state, and private universities. Apply online today.`,
  keywords: [
    "IJMB registration",
    "JUPEB registration",
    "IJMB and JUPEB",
    "IJMB vs JUPEB",
    "IJMB 2026",
    "JUPEB 2026",
    "IJMB programme Nigeria",
    "JUPEB programme Nigeria",
    "direct entry 200 level",
    "200 level without UTME",
    "IJMB form fee",
    "JUPEB form fee",
    "direct entry admission Nigeria",
    "ABU Zaria IJMB",
  ],
  alternates: {
    canonical: "https://www.ijmb.info",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    title: `IJMB & JUPEB Registration ${YEAR} Nigeria | 200 Level Without UTME`,
    description:
      `Nigeria's unified IJMB & JUPEB registration portal. Apply for the ${YEAR} session and gain direct entry into 200 level at 200+ universities without UTME.`,
    url: "https://www.ijmb.info",
    siteName: "IJMB & JUPEB Info",
    images: [
      {
        url: "https://www.ijmb.info/ijmb-logo.jpeg",
        width: 400,
        height: 400,
        alt: `IJMB & JUPEB Registration Portal Nigeria ${YEAR} – Direct Entry 200 Level`,
      },
      {
        url: "https://www.ijmb.info/jupeb-logo.png",
        width: 500,
        height: 500,
        alt: `JUPEB Official Crest – Direct Entry 200 Level Programme ${YEAR}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `IJMB & JUPEB Registration ${YEAR} Nigeria | 200 Level Without UTME`,
    description:
      "Register for IJMB or JUPEB and gain Direct Entry into 200 level without UTME. Accepted by 200+ Nigerian universities. Apply now.",
    images: ["https://www.ijmb.info/ijmb-logo.jpeg"],
    site: "@ijmbinfo",
    creator: "@ijmbinfo",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Index />
    </>
  );
}
