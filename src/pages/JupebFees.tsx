'use client';

import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { CheckCircle, ArrowRight, Mail } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const faqs = [
  {
    question: "How much is the JUPEB registration form fee?",
    answer: "The JUPEB registration form fee is ₦20,000. Full tuition and accommodation fee schedules are provided on your student dashboard upon admission or via support@ijmb.info.",
  },
  {
    question: "Can JUPEB tuition be paid in instalments?",
    answer: "Yes, approved candidates may request tuition instalment guidance through the admissions office on their student dashboard or by emailing support@ijmb.info.",
  },
  {
    question: "Is hostel accommodation compulsory for JUPEB?",
    answer: "No. Hostel accommodation is optional and can be managed from your student dashboard after admission.",
  },
  {
    question: "What does the JUPEB registration form fee cover?",
    answer: "The ₦20,000 registration form fee covers your online application processing and study centre placement across all 36 states and FCT Abuja.",
  },
];

const JupebFees = () => (
  <>
    <SEOHead
      title={`JUPEB Registration Form Fee ${YEAR} – How Much Does JUPEB Cost?`}
      description={`The JUPEB registration form fee is ₦20,000 for the ${YEAR} session across all 36 states & FCT. Start your application today and contact us for full centre fee details.`}
      canonical="https://www.ijmb.info/jupeb-fees"
    />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "JUPEB Fees" }]} />

    <section className="section-padding">
      <div className="container-narrow">
        <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-6">JUPEB Fees in Nigeria {YEAR}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
          Begin your <strong>JUPEB {YEAR}</strong> Direct Entry application across all 36 states and FCT Abuja with a single registration form fee, and receive your full centre fee schedule upon admission.
        </p>

        {/* Registration Form Fee Highlight */}
        <h2 className="text-2xl font-heading font-bold mt-10 mb-4">JUPEB Registration Form Fee</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          To begin your JUPEB application online, all you need to pay is the registration form fee:
        </p>

        <div className="bg-indigo-50/70 border-2 border-indigo-300 rounded-2xl p-8 sm:p-10 text-center mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-700 mb-2">JUPEB Registration Form Fee</p>
          <div className="text-5xl font-extrabold text-indigo-700 mb-3">₦20,000</div>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            One-time payment to start your JUPEB Direct Entry application across all 36 states and FCT Abuja.
          </p>
          <Link
            href="/register?programme=jupeb"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold bg-indigo-700 text-white hover:bg-indigo-800 transition-colors"
          >
            Register for JUPEB <ArrowRight size={16} />
          </Link>
        </div>

        <div className="bg-indigo-50/40 border border-indigo-200 p-5 rounded-xl mb-10 text-center">
          <p className="text-muted-foreground text-sm leading-relaxed">
            Tuition, optional hostel accommodation, and other centre fees are shared upon admission on your student dashboard or by emailing{" "}
            <a
              href="mailto:support@ijmb.info"
              className="text-indigo-700 font-semibold underline hover:opacity-80 transition-opacity"
            >
              support@ijmb.info
            </a>
            .
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <a
            href="mailto:support@ijmb.info?subject=JUPEB%20Fee%20Enquiry&body=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20JUPEB%20fees%20and%20how%20to%20register."
            className="inline-flex items-center gap-3 bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-base shadow hover:bg-indigo-800 transition-colors"
          >
            <Mail size={20} />
            Get Full Fee Details — Email Us
          </a>
        </div>

        <h2 className="text-2xl font-heading font-bold mt-10 mb-4">What You Get with JUPEB</h2>
        <div className="space-y-3 mb-10">
          {[
            "Skip 100 level and gain Direct Entry admission into 200 level without UTME",
            "Nationwide access across all 36 states of Nigeria and FCT Abuja",
            "Intensive 9-month A-Level curriculum aligned with top federal, state & private universities",
            "Optional hostel accommodation available directly on your dashboard after admission",
            "Dedicated admissions guidance from application through JAMB Direct Entry",
          ].map((item) => (
            <div key={item} className="flex gap-3 items-start">
              <CheckCircle size={18} className="text-indigo-600 flex-shrink-0 mt-1" />
              <p className="text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>

        <InternalLinks exclude="/jupeb-fees" />
      </div>
    </section>

    <FAQSection faqs={faqs} />
    <CTASection />
  </>
);

export default JupebFees;
