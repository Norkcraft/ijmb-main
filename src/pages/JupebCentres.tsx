'use client';

import { useState, useMemo } from "react";
import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { Input } from "@/components/ui/input";
import { NIGERIA_STATES, NIGERIA_REGIONS } from "@/data/nigeriaLocations";
import { MapPin, ArrowRight, Search, GraduationCap } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const faqs = [
  {
    question: "Which states have JUPEB study centres?",
    answer: "JUPEB registration and study centres cover all 36 states of Nigeria plus the Federal Capital Territory (FCT Abuja). Click any state below to view local centre info, nearby universities, and fees.",
  },
  {
    question: "Is hostel accommodation available at JUPEB centres?",
    answer: "Yes, optional hostel accommodation (₦150,000) is available and can be selected from your dashboard after admission.",
  },
  {
    question: "Can I choose my preferred JUPEB state during registration?",
    answer: "Yes. When completing Step 1 of your application form, you can select your preferred study centre in any of the 36 states or FCT Abuja.",
  },
  {
    question: "How much does JUPEB registration cost?",
    answer: "The JUPEB online form fee is ₦20,000, acceptance fee is ₦30,000, full tuition is ₦500,000, optional hostel is ₦150,000, and final exam fee is ₦50,000.",
  },
];

const JupebCentres = () => {
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NIGERIA_REGIONS.map((region) => {
      const states = NIGERIA_STATES.filter(
        (s) =>
          s.region === region &&
          (!q ||
            s.name.toLowerCase().includes(q) ||
            s.capital.toLowerCase().includes(q) ||
            s.universities.some((u) => u.toLowerCase().includes(q)))
      );
      return { region, states };
    }).filter((g) => g.states.length > 0);
  }, [query]);

  return (
    <>
      <SEOHead
        title={`JUPEB Study Centres in Nigeria ${YEAR} – All 36 States & FCT`}
        description={`Find JUPEB study centres across all 36 states of Nigeria and FCT Abuja for the ${YEAR} academic session. View state guides, local universities, and apply online.`}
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
              Our JUPEB programme covers <strong>all 36 states of Nigeria and the Federal Capital Territory (Abuja)</strong>.
              Select your state below to see the study hub, nearby accepting universities, and local registration steps.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/register?programme=jupeb"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-indigo-700 text-white hover:bg-indigo-800 transition-colors"
              >
                Register for JUPEB Now <ArrowRight size={16} />
              </Link>
              <Link
                href="/universities-accepting-jupeb"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold border hover:bg-muted transition-colors text-sm"
              >
                <GraduationCap size={16} /> View Accepting Universities
              </Link>
            </div>
          </div>

          <div className="max-w-md mb-10 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search state, city, or university (e.g. Lagos, UNN, UNILAG)..."
              className="pl-10"
            />
          </div>

          <div className="space-y-10 mb-12">
            {grouped.map(({ region, states }) => (
              <div key={region}>
                <h2 className="text-xl font-heading font-bold mb-4 text-foreground flex items-center justify-between border-b pb-2">
                  <span>{region} States</span>
                  <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                    {states.length} {states.length === 1 ? "State" : "States"}
                  </span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {states.map((state) => (
                    <Link
                      key={state.slug}
                      href={`/jupeb-in-${state.slug}`}
                      className="group flex flex-col justify-between p-4 rounded-xl border bg-card hover:border-indigo-400 hover:shadow-sm transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-bold text-foreground group-hover:text-indigo-700 transition-colors flex items-center gap-1.5">
                            <MapPin size={15} className="text-indigo-600 shrink-0" />
                            {state.name}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Centre: {state.capital}
                          </p>
                        </div>
                        <ArrowRight size={14} className="text-muted-foreground group-hover:text-indigo-700 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-3 line-clamp-1">
                        Top nearby: {state.universities[0]}
                      </p>
                    </Link>
                  ))}
                </div>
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
};

export default JupebCentres;
