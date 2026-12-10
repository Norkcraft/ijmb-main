'use client';

import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { CheckCircle, ArrowRight, Scale } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const rows = [
  { feature: "Full Name", ijmb: "Interim Joint Matriculation Board", jupeb: "Joint Universities Preliminary Examinations Board" },
  { feature: "Moderating Body", ijmb: "Ahmadu Bello University (ABU), Zaria", jupeb: "University of Lagos (UNILAG) & Consortium Universities" },
  { feature: "Duration", ijmb: "9–12 Months (1 Academic Session)", jupeb: "9–10 Months (1 Academic Session)" },
  { feature: "Entry Level", ijmb: "200 Level Direct Entry (No UTME)", jupeb: "200 Level Direct Entry (No UTME)" },
  { feature: "O-Level Requirement", ijmb: "5 Credits incl. English & Maths (Awaiting accepted)", jupeb: "5 Credits incl. English & Maths (Awaiting accepted)" },
  { feature: "Form Fee (Portal)", ijmb: "₦10,000", jupeb: "₦20,000" },
  { feature: "Acceptance Fee", ijmb: "₦30,000", jupeb: "₦30,000" },
  { feature: "Tuition Fee", ijmb: "₦350,000", jupeb: "₦500,000" },
  { feature: "Optional Hostel Fee", ijmb: "₦150,000", jupeb: "₦150,000" },
  { feature: "Final Exam Fee", ijmb: "₦50,000", jupeb: "₦50,000" },
  { feature: "Study Centre Reach", ijmb: "10 Flagship Campus States Nationwide", jupeb: "All 36 States of Nigeria + FCT Abuja (37 Centres)" },
  { feature: "Strongest University Footprint", ijmb: "Northern, Middle-Belt & select Southern universities (ABU, UNILORIN, BUK, UNIJOS, LASU, UI, DELSU)", jupeb: "Southern Founding Consortium, State & Private universities (UNILAG, OAU, UNN, UNIBEN, UNIPORT, FUTO, FUTA, LASU)" },
  { feature: "Grading Scale", ijmb: "A–E across 3 subjects + 1 bonus (16 pts max)", jupeb: "A–E across 3 subjects + 1 bonus (16 pts max)" },
];

const faqs = [
  {
    question: "Which is easier to pass between IJMB and JUPEB?",
    answer: "Both IJMB and JUPEB follow standard Nigerian A-Level syllabuses across 3 subjects and award up to 16 points. Difficulty is comparable; success depends far more on early registration, attendance, and past-question practice.",
  },
  {
    question: "Does UNILAG accept IJMB or only JUPEB?",
    answer: "UNILAG is a founding member of JUPEB and overwhelmingly favours JUPEB for Direct Entry into competitive courses like Medicine, Law, and Engineering. If UNILAG or OAU is your primary goal, choose JUPEB.",
  },
  {
    question: "Which universities strongly favour IJMB?",
    answer: "ABU Zaria, University of Ilorin (UNILORIN), BUK Kano, UNIJOS, FUT Minna, UI, LASU, OOU, UNIZIK, and most federal/state universities in Northern and North-Central Nigeria have large annual IJMB Direct Entry intakes.",
  },
  {
    question: "Can I switch between IJMB and JUPEB after creating an account?",
    answer: "Yes—while your application is still a draft before form-fee payment, you can switch freely between IJMB and JUPEB directly on your student dashboard.",
  },
];

const IjmbVsJupeb = () => (
  <>
    <SEOHead
      title={`IJMB vs JUPEB ${YEAR}: Differences, Fees, Centres & Which is Better`}
      description={`Complete IJMB vs JUPEB comparison for ${YEAR}. Compare fees (₦10k vs ₦20k form; ₦350k vs ₦500k tuition), study centres, UNILAG/OAU/UNILORIN acceptance, and Direct Entry points.`}
      canonical="https://www.ijmb.info/ijmb-vs-jupeb"
    />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "IJMB vs JUPEB" }]} />

    <section className="section-padding">
      <div className="max-w-5xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
          <Scale size={14} /> Direct Entry Guide ({YEAR})
        </span>
        <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-6">
          IJMB vs JUPEB ({YEAR}): Differences, Fees &amp; Which One Should You Choose?
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-10">
          Both <strong>IJMB</strong> and <strong>JUPEB</strong> are nationally approved A-Level programmes that bypass JAMB UTME and place you straight into <strong>200 Level</strong> at Nigerian universities.
          Here is every real difference in fees, centres, moderating boards, and target universities so you choose right the first time.
        </p>

        {/* Side-by-side comparison table */}
        <div className="overflow-x-auto border rounded-2xl mb-12 shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/60 border-b">
                <th className="text-left p-4 font-bold text-foreground">Comparison Factor</th>
                <th className="text-left p-4 font-bold text-emerald-800 bg-emerald-50/70">IJMB Programme</th>
                <th className="text-left p-4 font-bold text-indigo-800 bg-indigo-50/70">JUPEB Programme</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((row) => (
                <tr key={row.feature} className="hover:bg-muted/20">
                  <td className="p-4 font-semibold text-foreground">{row.feature}</td>
                  <td className="p-4 text-muted-foreground bg-emerald-50/20">{row.ijmb}</td>
                  <td className="p-4 text-muted-foreground bg-indigo-50/20">{row.jupeb}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Decision cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="p-6 rounded-2xl border-2 border-emerald-500/30 bg-emerald-50/40 space-y-4">
            <h2 className="text-2xl font-heading font-bold text-emerald-950">Choose IJMB If You…</h2>
            <ul className="space-y-3 text-sm text-emerald-950/90">
              <li className="flex items-start gap-2.5"><CheckCircle size={16} className="text-emerald-700 mt-0.5 shrink-0" /> Want the most budget-friendly A-Level tuition (₦10,000 form / ₦350,000 tuition).</li>
              <li className="flex items-start gap-2.5"><CheckCircle size={16} className="text-emerald-700 mt-0.5 shrink-0" /> Plan to apply to UNILORIN, ABU Zaria, BUK, UNIJOS, UNIABUJA, UI, or LASU.</li>
              <li className="flex items-start gap-2.5"><CheckCircle size={16} className="text-emerald-700 mt-0.5 shrink-0" /> Prefer studying at one of our 10 flagship IJMB campus hubs (Anambra, Kwara, Lagos, Abuja, Oyo, Ogun, Ekiti, Osun, Delta, Plateau).</li>
            </ul>
            <Link href="/register?programme=ijmb" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-700 text-white font-bold text-sm hover:bg-emerald-800 transition-colors">
              Apply for IJMB Now <ArrowRight size={15} />
            </Link>
          </div>

          <div className="p-6 rounded-2xl border-2 border-indigo-500/30 bg-indigo-50/40 space-y-4">
            <h2 className="text-2xl font-heading font-bold text-indigo-950">Choose JUPEB If You…</h2>
            <ul className="space-y-3 text-sm text-indigo-950/90">
              <li className="flex items-start gap-2.5"><CheckCircle size={16} className="text-indigo-700 mt-0.5 shrink-0" /> Are targeting UNILAG, OAU Ile-Ife, UNN Nsukka, UNIBEN, UNIPORT, FUTA, or FUTO.</li>
              <li className="flex items-start gap-2.5"><CheckCircle size={16} className="text-indigo-700 mt-0.5 shrink-0" /> Want to attend a local study centre in ANY of the 36 states of Nigeria or FCT Abuja.</li>
              <li className="flex items-start gap-2.5"><CheckCircle size={16} className="text-indigo-700 mt-0.5 shrink-0" /> Target southern state or private universities where JUPEB is the primary foundation standard.</li>
            </ul>
            <Link href="/register?programme=jupeb" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-indigo-700 text-white font-bold text-sm hover:bg-indigo-800 transition-colors">
              Apply for JUPEB Now <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <InternalLinks exclude="/ijmb-vs-jupeb" />
      </div>
    </section>

    <FAQSection faqs={faqs} />
    <CTASection />
  </>
);

export default IjmbVsJupeb;
