'use client';

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import outdoorStudy from "@/assets/02-ijmb-outdoor-group-study.png";
import geographyFieldStudy from "@/assets/10-ijmb-geography-field-study.png";
import { NIGERIA_STATES_BY_SLUG } from "@/data/nigeriaLocations";
import { ArrowRight, CheckCircle, MapPin, Star, GraduationCap } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

interface Props {
  stateSlug?: string;
}

const JupebLocationPage = ({ stateSlug }: Props) => {
  const normalizedSlug = (stateSlug ?? "lagos").toLowerCase();
  const data = NIGERIA_STATES_BY_SLUG[normalizedSlug] ?? NIGERIA_STATES_BY_SLUG.lagos;

  const faqs = useMemo(() => [
    {
      question: `How much is the JUPEB registration form in ${data.name}?`,
      answer: `The JUPEB online application form fee in ${data.name} (${data.stateFullName}) is ₦20,000 for the ${YEAR} session. Upon admission, the acceptance fee is ₦30,000, full tuition is ₦500,000, optional hostel accommodation is ₦150,000, and the exam fee is ₦50,000.`,
    },
    {
      question: `Where is the JUPEB study centre in ${data.name}?`,
      answer: `Our ${data.capital} study centre serves JUPEB candidates across ${data.stateFullName} (${data.region}). Select ${data.capital} (${data.name}) in Step 1 when completing your online application form.`,
    },
    {
      question: `Which universities accept JUPEB from ${data.name}?`,
      answer: `JUPEB results are recognised nationwide by federal, state, and private universities—including ${data.universities.slice(0, 3).join(", ")}, plus UNILAG, OAU, UNN, UNIBEN, UNILORIN, and UI.`,
    },
    {
      question: `Can I apply for JUPEB in ${data.name} with Awaiting O-Level Results?`,
      answer: `Yes. Candidates awaiting WAEC, NECO, or NABTEB results can register for JUPEB in ${data.name}, begin lectures, and upload their 5 O-Level credits (including English and Mathematics) before Direct Entry university screening.`,
    },
    {
      question: `How many points do I need in JUPEB for Medicine, Law, or Engineering?`,
      answer: `JUPEB grades range from 1 to 16 points (5 points per A-grade subject + 1 bonus point). Competitive courses such as Medicine, Pharmacy, and Law usually require 12–15 points, while Sciences, Social Sciences, and Arts accept 7–11 points depending on the university.`,
    },
  ], [data]);

  const nearbyStates = data.nearbySlugs
    .map((slug) => NIGERIA_STATES_BY_SLUG[slug])
    .filter(Boolean);

  return (
    <>
      <SEOHead
        title={`JUPEB in ${data.name} ${YEAR} – Study Centre, Fees & Registration`}
        description={`Register for JUPEB in ${data.name} (${data.capital}). Form fee ₦20,000, 36 states + FCT coverage, and 200-level Direct Entry without UTME.`}
        canonical={`https://www.ijmb.info/jupeb-in-${data.slug}`}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "JUPEB Centres", href: "/jupeb-centres-in-nigeria" },
          { label: `JUPEB in ${data.name}` },
        ]}
      />

      {/* Hero */}
      <section className="hero-gradient text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-indigo-500/25 border border-indigo-300/30 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              JUPEB {YEAR} · {data.region}
            </span>
            <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-4 leading-tight">
              JUPEB Study Centre in {data.name} — {data.capital} ({YEAR})
            </h1>
            <p className="text-lg opacity-90 leading-relaxed mb-6">
              {data.stateFullName} is {data.desc}, home to {data.population}. Register online for{" "}
              <strong>JUPEB in {data.name}</strong> and gain 200-level Direct Entry into Nigerian universities without JAMB UTME.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register?programme=jupeb"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold cta-gradient text-accent-foreground hover:opacity-90 transition-opacity"
              >
                Apply for JUPEB in {data.name} <ArrowRight size={16} />
              </Link>
              <Link
                href="/jupeb-fees"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium border border-primary-foreground/30 hover:bg-primary-foreground/10 transition-colors"
              >
                View JUPEB Fee Breakdown
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-10">
              {/* Unique State Overview */}
              <div>
                <h2 className="text-2xl font-heading font-bold mb-4">Why Study JUPEB in {data.name}?</h2>
                <p className="text-muted-foreground leading-relaxed mb-5">{data.uniqueIntroJupeb}</p>
                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  {data.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-4 border rounded-xl bg-card">
                      <Star size={16} className="text-indigo-600 mt-0.5 shrink-0" />
                      <p className="text-sm font-medium text-foreground">{h}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Universities Serving This State */}
              <div>
                <h2 className="text-2xl font-heading font-bold mb-3">
                  Universities Accepting JUPEB in &amp; Around {data.name}
                </h2>
                <p className="text-muted-foreground mb-4">
                  JUPEB Direct Entry candidates in {data.stateFullName} commonly target these federal, state, and private institutions (plus over 80+ universities nationwide):
                </p>
                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  {data.universities.map((uni, i) => (
                    <div key={i} className="flex items-center gap-2.5 p-3.5 bg-indigo-50/70 border border-indigo-200/70 rounded-xl text-sm font-medium">
                      <GraduationCap size={16} className="text-indigo-700 shrink-0" />
                      {uni}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Explore our full{" "}
                  <Link href="/universities-accepting-jupeb" className="text-indigo-700 font-semibold hover:underline">
                    List of Universities Accepting JUPEB in Nigeria →
                  </Link>
                </p>
              </div>

              {/* JUPEB Grading & Points Cut-Off Table */}
              <div>
                <h2 className="text-2xl font-heading font-bold mb-3">
                  JUPEB Cut-Off Points &amp; Subject Guide (16-Point Scale)
                </h2>
                <p className="text-muted-foreground mb-4">
                  JUPEB awards up to <strong>16 points</strong> (A = 5, B = 4, C = 3, D = 2, E = 1, plus +1 bonus point for passing all three subjects). Recommended targets for universities serving {data.name}:
                </p>
                <div className="overflow-x-auto border rounded-xl">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-indigo-50 border-b">
                        <th className="text-left p-3 font-semibold text-foreground">Course / Faculty</th>
                        <th className="text-center p-3 font-semibold text-foreground whitespace-nowrap">Target Points</th>
                        <th className="text-left p-3 font-semibold text-foreground hidden sm:table-cell">A-Level Subjects</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        { course: "Medicine, Dentistry & Nursing", points: "13–15", subjects: "Biology · Chemistry · Physics" },
                        { course: "Pharmacy & Allied Health", points: "11–14", subjects: "Biology · Chemistry · Physics" },
                        { course: "Law & Mass Communication", points: "12–14", subjects: "Literature · Government · CRS/Economics" },
                        { course: "Engineering & Architecture", points: "10–13", subjects: "Mathematics · Physics · Chemistry" },
                        { course: "Computer Science & Software Eng.", points: "9–12", subjects: "Mathematics · Physics · Chemistry/Economics" },
                        { course: "Accounting, Banking & Business Admin", points: "8–11", subjects: "Economics · Accounting · Government" },
                        { course: "Pure Sciences & Agriculture", points: "7–10", subjects: "Relevant 3 Science subjects" },
                        { course: "Arts, Education & Humanities", points: "6–9", subjects: "Literature · Government · CRS/IRS/History" },
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                          <td className="p-3 font-medium text-foreground">{row.course}</td>
                          <td className="p-3 text-center">
                            <span className="inline-block bg-indigo-100 text-indigo-800 font-bold text-xs px-2.5 py-1 rounded-full">
                              {row.points} pts
                            </span>
                          </td>
                          <td className="p-3 text-muted-foreground hidden sm:table-cell">{row.subjects}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Fee Breakdown */}
              <div>
                <h2 className="text-2xl font-heading font-bold mb-3">
                  JUPEB Fees in {data.name} ({YEAR})
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { label: "Application Form Fee", amount: "₦20,000", note: "One-time online payment" },
                    { label: "Acceptance Fee", amount: "₦30,000", note: "Payable upon admission" },
                    { label: "Tuition Fee", amount: "₦500,000", note: "Full academic session" },
                    { label: "Hostel Accommodation", amount: "₦150,000", note: "Optional campus hostel" },
                    { label: "JUPEB Exam Fee", amount: "₦50,000", note: "Final exam clearance" },
                  ].map((fee) => (
                    <div key={fee.label} className="p-4 border rounded-xl bg-card">
                      <p className="text-xs text-muted-foreground">{fee.label}</p>
                      <p className="text-xl font-bold text-indigo-700 mt-0.5">{fee.amount}</p>
                      <p className="text-xs text-muted-foreground mt-1">{fee.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pro Tip Callout */}
              <div className="flex items-start gap-4 p-5 bg-amber-50 border border-amber-200 rounded-xl">
                <Star size={20} className="text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-amber-900 mb-1">
                    Admissions Tip for {data.name} Candidates
                  </p>
                  <p className="text-sm text-amber-800 leading-relaxed">{data.tipJupeb}</p>
                </div>
              </div>

              {/* How to Apply */}
              <div>
                <h2 className="text-2xl font-heading font-bold mb-4">How to Register for JUPEB in {data.name}</h2>
                <div className="space-y-4">
                  {[
                    { step: "1", title: "Create JUPEB Portal Account", desc: "Register on the portal with JUPEB selected as your academic programme." },
                    { step: "2", title: `Select ${data.capital} (${data.name}) Centre`, desc: `Fill your bio-data, O-Level grades, intended course, 3 A-Level subjects, and choose ${data.name} in Step 1.` },
                    { step: "3", title: "Pay the ₦20,000 Form Fee", desc: "Pay securely via Paystack (card, bank transfer, USSD) or upload bank receipt for fast confirmation." },
                    { step: "4", title: "Submit & Receive Admission Letter", desc: "Upload your passport & O-Level (or Awaiting Result) and download your official JUPEB admission letter." },
                  ].map((s) => (
                    <div key={s.step} className="flex gap-4 items-start p-4 border rounded-xl bg-card">
                      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-indigo-700 text-white flex items-center justify-center font-bold text-sm">
                        {s.step}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-foreground">{s.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compare with IJMB Cross-Link */}
              <div className="p-6 rounded-xl border bg-muted/30 space-y-2">
                <h3 className="font-heading font-bold text-lg text-foreground">
                  Comparing JUPEB vs IJMB in {data.name}?
                </h3>
                <p className="text-sm text-muted-foreground">
                  Unsure whether JUPEB or IJMB fits your target university best? Read our side-by-side{" "}
                  <Link href="/ijmb-vs-jupeb" className="text-primary font-semibold hover:underline">
                    IJMB vs JUPEB Comparison Guide
                  </Link>{" "}
                  or view{" "}
                  <Link href={`/ijmb-in-${data.slug}`} className="text-primary font-semibold hover:underline">
                    IJMB in {data.name}
                  </Link>
                  .
                </p>
              </div>

              {/* Nearby States Internal Links */}
              {nearbyStates.length > 0 && (
                <div>
                  <h2 className="text-xl font-heading font-bold mb-3">
                    JUPEB Study Centres in Nearby States
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {nearbyStates.map((ns) => (
                      <Link
                        key={ns.slug}
                        href={`/jupeb-in-${ns.slug}`}
                        className="flex items-center gap-2 p-3 border rounded-xl bg-card hover:border-indigo-400 transition-colors text-sm font-medium"
                      >
                        <MapPin size={14} className="text-indigo-600 shrink-0" />
                        <span>{ns.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <InternalLinks exclude={`/jupeb-in-${data.slug}`} />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src={outdoorStudy}
                    alt={`JUPEB students studying together in ${data.name}`}
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="h-[220px] w-full object-cover"
                  />
                </div>

                <div className="bg-indigo-950 text-white p-6 rounded-xl">
                  <h3 className="font-heading font-bold text-lg mb-2">
                    Register for JUPEB in {data.name}
                  </h3>
                  <p className="text-sm opacity-90 mb-4">
                    {YEAR} registration is open. Gain Direct Entry into 200 Level without UTME.
                  </p>
                  <div className="space-y-2 text-sm opacity-85 mb-5">
                    <p className="flex items-center gap-2"><CheckCircle size={14} /> Form fee: ₦20,000</p>
                    <p className="flex items-center gap-2"><CheckCircle size={14} /> Study location: {data.capital}, {data.name}</p>
                    <p className="flex items-center gap-2"><CheckCircle size={14} /> All 36 states + FCT supported</p>
                  </div>
                  <Link
                    href="/register?programme=jupeb"
                    className="block w-full text-center px-6 py-3 font-bold rounded-lg cta-gradient text-accent-foreground hover:opacity-90 transition-opacity"
                  >
                    Apply Now <ArrowRight size={16} className="inline ml-1" />
                  </Link>
                </div>

                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={geographyFieldStudy}
                    alt={`Students at A-Level practical study session in ${data.name}`}
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="h-[190px] w-full object-cover"
                  />
                </div>

                <div className="border rounded-xl p-5 bg-card space-y-3">
                  <p className="font-semibold text-sm text-foreground">Quick Facts — {data.name}</p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p className="flex justify-between"><span>State / FCT</span><span className="font-medium text-foreground">{data.name}</span></p>
                    <p className="flex justify-between"><span>Study City</span><span className="font-medium text-foreground">{data.capital}</span></p>
                    <p className="flex justify-between"><span>Region</span><span className="font-medium text-foreground">{data.region}</span></p>
                    <p className="flex justify-between"><span>Form Fee</span><span className="font-medium text-foreground">₦20,000</span></p>
                    <p className="flex justify-between"><span>Acceptance Fee</span><span className="font-medium text-foreground">₦30,000</span></p>
                    <p className="flex justify-between"><span>Tuition Fee</span><span className="font-medium text-foreground">₦500,000</span></p>
                    <p className="flex justify-between"><span>Hostel Fee</span><span className="font-medium text-foreground">₦150,000</span></p>
                    <p className="flex justify-between"><span>Exam Fee</span><span className="font-medium text-foreground">₦50,000</span></p>
                    <p className="flex justify-between"><span>Session</span><span className="font-medium text-foreground">{YEAR}</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <CTASection title={`Start Your JUPEB Application in ${data.name} Today`} />
    </>
  );
};

export default JupebLocationPage;
