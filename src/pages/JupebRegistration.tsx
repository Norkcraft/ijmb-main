'use client';

import Link from "next/link";
import Image from "next/image";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import onlineApplication from "@/assets/09-ijmb-student-online-application.png";
import { CheckCircle, FileText, ArrowRight } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const faqs = [
  { question: "How do I register for JUPEB online?", answer: "Visit our registration page, choose JUPEB as your programme, fill in your personal details and O-Level results, select your preferred 3-subject combination and study centre in any of Nigeria's 36 states or FCT, pay the ₦20,000 form fee, and submit your application." },
  { question: "Where are JUPEB study centres located?", answer: "JUPEB study centres are available across all 36 states of Nigeria and the Federal Capital Territory (FCT Abuja), making it easy to study close to home." },
  { question: "Can I register for JUPEB without JAMB?", answer: "Yes. You do not need a JAMB/UTME score to register for the JUPEB programme. After passing JUPEB, you apply for 200-level Direct Entry through JAMB." },
  { question: "What documents do I need for JUPEB registration?", answer: "You need your O-Level result (WAEC/NECO/NABTEB or awaiting result), a recent passport photograph, and a valid means of identification." },
  { question: "How much is the JUPEB registration form fee?", answer: "The JUPEB application form fee is ₦20,000. Full tuition, optional hostel, and other programme fee schedules are provided on your student dashboard upon admission or by contacting support@ijmb.info." },
];

const JupebRegistration = () => (
  <>
    <SEOHead
      title={`JUPEB Registration Form ${YEAR} – Apply Online Now`}
      description={`Complete your JUPEB registration form online for ${YEAR}. Nationwide study centres across all 36 states and FCT for 200-level Direct Entry admission.`}
      canonical="https://www.ijmb.info/jupeb-registration"
      keywords={`JUPEB registration form, JUPEB registration ${YEAR}, register for JUPEB online, JUPEB form fee`}
    />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "JUPEB Registration" }]} />

    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-6">
              JUPEB Registration Form {YEAR}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The JUPEB (Joint Universities Preliminary Examinations Board) registration form for the {YEAR} academic session is now open.
              Register online today across any of our centres in all 36 states and FCT Abuja to gain Direct Entry admission into 200 level without writing UTME.
            </p>

            <h2 className="text-2xl font-heading font-bold mt-10 mb-4">How to Register for JUPEB</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Follow these steps to complete your JUPEB registration online:
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Confirm you meet the JUPEB admission requirements (minimum 5 O-Level credits)",
                "Select JUPEB on the registration page and create your student portal account",
                "Choose your preferred study centre from all 36 states of Nigeria or FCT Abuja",
                "Select 3 A-Level subjects aligned with your intended university course",
                "Upload your passport photograph and O-Level result (or indicate awaiting result)",
                "Pay the ₦20,000 JUPEB registration form fee securely online",
                "Download your application slip and receive your admission offer once reviewed",
                "Accept your admission and resume lectures at your chosen JUPEB centre",
              ].map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </div>
                  <p className="text-muted-foreground pt-1">{step}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-heading font-bold mt-10 mb-4">JUPEB Registration Eligibility</h2>
            <ul className="space-y-3 mb-8">
              {[
                "Minimum of 5 O-Level credits in relevant subjects including English Language and Mathematics",
                "WAEC, NECO, or NABTEB result (awaiting result candidates may also apply)",
                "Must be at least 14 years old at the time of application",
                "No JAMB/UTME score is required to enrol for JUPEB",
              ].map((item, i) => (
                <li key={i} className="flex gap-2 text-muted-foreground">
                  <CheckCircle size={18} className="text-indigo-600 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-heading font-bold mt-10 mb-4">Documents Required for JUPEB</h2>
            <ul className="space-y-3 mb-8">
              {[
                "O-Level result slip or certificate (WAEC/NECO/NABTEB)",
                "Recent passport photograph",
                "Birth certificate or age declaration",
                "Valid means of identification",
                "Payment receipt from your student dashboard",
              ].map((item, i) => (
                <li key={i} className="flex gap-2 text-muted-foreground">
                  <FileText size={18} className="text-indigo-600 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>

            <InternalLinks exclude="/jupeb-registration" />
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={onlineApplication}
                  alt="Student applying for JUPEB online"
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-[250px] w-full object-cover"
                />
              </div>
              <div className="bg-indigo-700 text-white p-6 rounded-xl">
                <h3 className="font-heading font-bold text-lg mb-3">Start Your JUPEB Application</h3>
                <p className="text-sm opacity-90 mb-4">
                  The {YEAR} JUPEB registration is open across all 36 states &amp; FCT. Form fee: ₦20,000.
                </p>
                <Link
                  href="/register?programme=jupeb"
                  className="block w-full text-center px-6 py-3 font-bold rounded-lg bg-white text-indigo-800 hover:bg-indigo-50 transition-colors"
                >
                  Apply for JUPEB Now <ArrowRight size={16} className="inline ml-1" />
                </Link>
              </div>
              <div className="bg-secondary p-6 rounded-xl">
                <h3 className="font-heading font-bold mb-3">JUPEB Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/jupeb-admission-requirements" className="text-primary hover:underline">→ JUPEB Requirements</Link></li>
                  <li><Link href="/jupeb-fees" className="text-primary hover:underline">→ JUPEB Fees Breakdown</Link></li>
                  <li><Link href="/jupeb-centres-in-nigeria" className="text-primary hover:underline">→ All 36 States + FCT Centres</Link></li>
                  <li><Link href="/ijmb-registration" className="text-primary hover:underline">→ Compare with IJMB Programme</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <FAQSection faqs={faqs} />
    <CTASection />
  </>
);

export default JupebRegistration;
