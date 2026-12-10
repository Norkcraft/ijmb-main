'use client';

import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { CheckCircle, ArrowRight } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const faqs = [
  { question: "How much is the JUPEB registration form fee?", answer: "The JUPEB registration form fee is ₦20,000." },
  { question: "How much is JUPEB tuition and acceptance fee?", answer: "The JUPEB acceptance fee is ₦30,000, full tuition fee is ₦500,000, optional hostel fee is ₦150,000, and examination fee is ₦50,000." },
  { question: "Can JUPEB tuition be paid in instalments?", answer: "Yes, approved candidates may request tuition instalment payment through the admissions office on their dashboard." },
  { question: "Is hostel accommodation compulsory for JUPEB?", answer: "No. Hostel accommodation (₦150,000) is optional and can be toggled on or off from your student dashboard payments tab." },
];

const feeItems = [
  { label: "Registration Form Fee", amount: "₦20,000", note: "Payable online when submitting your JUPEB application" },
  { label: "Acceptance Fee", amount: "₦30,000", note: "Payable after receiving your provisional admission offer" },
  { label: "Tuition Fee", amount: "₦500,000", note: "Covers full 1-year academic session lectures & tutorials" },
  { label: "Hostel Accommodation (Optional)", amount: "₦150,000", note: "Optional student hostel accommodation for the session" },
  { label: "Examination Fee", amount: "₦50,000", note: "JUPEB final examination registration & processing" },
];

const JupebFees = () => (
  <>
    <SEOHead
      title={`JUPEB Fees in Nigeria ${YEAR} – Complete Fee Breakdown`}
      description={`Complete breakdown of JUPEB fees for ${YEAR}: ₦20,000 form fee, ₦30,000 acceptance, ₦500,000 tuition, ₦150,000 hostel, and ₦50,000 exam fee.`}
      canonical="https://www.ijmb.info/jupeb-fees"
    />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "JUPEB Fees" }]} />

    <section className="section-padding">
      <div className="container-narrow">
        <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-6">JUPEB Fees in Nigeria {YEAR}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
          Below is the transparent fee structure for the <strong>JUPEB {YEAR} academic session</strong>. All payments are processed
          securely through your student dashboard after registering.
        </p>

        <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-8 text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-700 mb-2">JUPEB Registration Form Fee</p>
          <div className="text-5xl font-extrabold text-indigo-700 mb-3">₦20,000</div>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            Begin your JUPEB Direct Entry registration across all 36 states and FCT Abuja.
          </p>
          <Link
            href="/register?programme=jupeb"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold bg-indigo-700 text-white hover:bg-indigo-800 transition-colors"
          >
            Register for JUPEB <ArrowRight size={16} />
          </Link>
        </div>

        <h2 className="text-2xl font-heading font-bold mb-4">Complete JUPEB Fee Schedule</h2>
        <div className="space-y-3 mb-10">
          {feeItems.map((item) => (
            <div key={item.label} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 rounded-xl border bg-card">
              <div>
                <p className="font-semibold text-foreground flex items-center gap-2">
                  <CheckCircle size={16} className="text-indigo-600 shrink-0" />
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 pl-6">{item.note}</p>
              </div>
              <div className="text-xl font-bold text-indigo-700 pl-6 sm:pl-0">{item.amount}</div>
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
