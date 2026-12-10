'use client';

import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { CheckCircle, XCircle, ArrowRight } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const faqs = [
  { question: "What are the minimum O-Level requirements for JUPEB?", answer: "You need at least 5 O-Level credits in relevant subjects including English Language and Mathematics (WAEC, NECO, or NABTEB) in not more than 2 sittings." },
  { question: "Can awaiting-result candidates apply for JUPEB?", answer: "Yes. Candidates awaiting their O-Level results can register and upload their results once released." },
  { question: "Do I need JAMB UTME to register for JUPEB?", answer: "No. JAMB UTME is not required to register for JUPEB. You only process JAMB Direct Entry after completing the programme." },
];

const JupebRequirements = () => (
  <>
    <SEOHead
      title={`JUPEB Admission Requirements ${YEAR} – Eligibility & Subjects`}
      description={`Complete JUPEB admission requirements for ${YEAR}. Minimum 5 O-Level credits, subject combinations, and Direct Entry 200-level eligibility.`}
      canonical="https://www.ijmb.info/jupeb-admission-requirements"
    />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "JUPEB Requirements" }]} />

    <section className="section-padding">
      <div className="container-narrow">
        <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-6">JUPEB Admission Requirements {YEAR}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
          The JUPEB programme shares the same accessible academic entry standards as IJMB, allowing qualified secondary school graduates
          to advance into 200 level without UTME.
        </p>

        <h2 className="text-2xl font-heading font-bold mt-10 mb-4">Academic Requirements for JUPEB</h2>
        <div className="space-y-3 mb-8">
          {[
            "Minimum of 5 credits in O-Level (WAEC, NECO, or NABTEB) at not more than 2 sittings",
            "Credits must include English Language and Mathematics",
            "Credits in 3 subjects relevant to your intended university course",
            "Awaiting O-Level result candidates may apply and upload results when available",
            "Select 3 A-Level subjects matching Science, Social Science, Commercial, or Arts tracks",
          ].map((req, i) => (
            <div key={i} className="flex gap-3 items-start">
              <CheckCircle size={18} className="text-indigo-600 flex-shrink-0 mt-1" />
              <p className="text-muted-foreground">{req}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-heading font-bold mt-10 mb-4">What You Do NOT Need</h2>
        <div className="space-y-3 mb-8">
          {[
            "JAMB/UTME score – Not required for JUPEB registration",
            "Post-UTME score – Not required",
            "Prior university admission – Not required",
          ].map((item, i) => (
            <div key={i} className="flex gap-3 items-start">
              <XCircle size={18} className="text-destructive flex-shrink-0 mt-1" />
              <p className="text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-4 my-8">
          <div>
            <p className="font-bold text-indigo-900">Ready to apply for JUPEB {YEAR}?</p>
            <p className="text-sm text-indigo-700">Available in all 36 states and FCT Abuja. Form fee: ₦20,000.</p>
          </div>
          <Link
            href="/register?programme=jupeb"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold bg-indigo-700 text-white hover:bg-indigo-800 transition-colors text-sm"
          >
            Apply for JUPEB <ArrowRight size={15} />
          </Link>
        </div>

        <InternalLinks exclude="/jupeb-admission-requirements" />
      </div>
    </section>

    <FAQSection faqs={faqs} />
    <CTASection />
  </>
);

export default JupebRequirements;
