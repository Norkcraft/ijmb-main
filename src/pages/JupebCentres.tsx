'use client';

import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { STATES_OF_NIGERIA } from "@/types/application";
import { MapPin, ArrowRight } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const faqs = [
  { question: "Which states have JUPEB study centres?", answer: "JUPEB registration and study centres cover all 36 states of Nigeria plus the Federal Capital Territory (FCT Abuja)." },
  { question: "Is hostel accommodation available at JUPEB centres?", answer: "Yes, optional hostel accommodation (₦150,000) is available and can be selected from your dashboard after admission." },
  { question: "Can I choose my preferred JUPEB state during registration?", answer: "Yes. When completing Step 1 of your application form, you can select your preferred centre in any of the 36 states or FCT Abuja." },
];

const JupebCentres = () => (
  <>
    <SEOHead
      title={`JUPEB Study Centres in Nigeria ${YEAR} – All 36 States & FCT`}
      description={`Find JUPEB study centres across all 36 states of Nigeria and FCT Abuja for the ${YEAR} academic session. Apply online today.`}
      canonical="https://www.ijmb.info/jupeb-centres-in-nigeria"
    />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "JUPEB Study Centres" }]} />

    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-6">
            JUPEB Study Centres Across All 36 States &amp; FCT ({YEAR})
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Our JUPEB programme is accessible nationwide across <strong>all 36 states of Nigeria and the Federal Capital Territory (Abuja)</strong>.
            Select your preferred state when filling out your online registration form.
          </p>
          <Link
            href="/register?programme=jupeb"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-indigo-700 text-white hover:bg-indigo-800 transition-colors"
          >
            Register for JUPEB Now <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-12">
          {STATES_OF_NIGERIA.map((state) => (
            <div key={state} className="flex items-center gap-2 p-3.5 rounded-xl border bg-card hover:border-indigo-300 transition-colors">
              <MapPin size={15} className="text-indigo-600 shrink-0" />
              <span className="text-sm font-medium text-foreground">{state}</span>
            </div>
          ))}
        </div>

        <InternalLinks exclude="/jupeb-centres-in-nigeria" />
      </div>
    </section>

    <FAQSection faqs={faqs} />
    <CTASection />
  </>
);

export default JupebCentres;
