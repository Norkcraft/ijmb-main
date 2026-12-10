'use client';

import { useState, useMemo } from "react";
import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { Input } from "@/components/ui/input";
import { CheckCircle, AlertCircle, BookOpen, GraduationCap, Search, ArrowRight } from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const federalUnis = [
  "University of Lagos (UNILAG) — Founding Member",
  "Obafemi Awolowo University (OAU), Ile-Ife — Founding Member",
  "University of Nigeria, Nsukka (UNN) — Founding Member",
  "University of Benin (UNIBEN) — Founding Member",
  "University of Port Harcourt (UNIPORT) — Founding Member",
  "University of Ilorin (UNILORIN)",
  "University of Ibadan (UI)",
  "University of Uyo (UNIUYO)",
  "Nnamdi Azikiwe University, Awka (UNIZIK)",
  "Federal University of Technology, Akure (FUTA)",
  "Federal University of Technology, Owerri (FUTO)",
  "Federal University of Agriculture, Abeokuta (FUNAAB)",
  "University of Calabar (UNICAL)",
  "University of Abuja (UNIABUJA)",
  "University of Jos (UNIJOS)",
  "Federal University Oye-Ekiti (FUOYE)",
  "Alex Ekwueme Federal University Ndufu-Alike (AE-FUNAI)",
  "Federal University of Petroleum Resources, Effurun (FUPRE)",
  "Federal University Lokoja (FUL)",
  "Federal University of Lafia (FULafia)",
  "Federal University Otuoke (FUO)",
  "Michael Okpara University of Agriculture, Umudike (MOUAU)",
];

const stateUnis = [
  "Lagos State University (LASU), Ojo",
  "Lagos State University of Science & Technology (LASUSTECH)",
  "Delta State University, Abraka (DELSU)",
  "Olabisi Onabanjo University, Ago-Iwoye (OOU)",
  "Osun State University, Osogbo (UNIOSUN)",
  "Ekiti State University, Ado-Ekiti (EKSU)",
  "Ladoke Akintola University of Technology (LAUTECH)",
  "Adekunle Ajasin University, Akungba-Akoko (AAUA)",
  "Rivers State University (RSU), Port Harcourt",
  "Ambrose Alli University, Ekpoma (AAU)",
  "Niger Delta University, Wilberforce Island (NDU)",
  "Chukwuemeka Odumegwu Ojukwu University (COOU)",
  "University of Delta, Agbor (UNIDEL)",
  "Enugu State University of Science & Technology (ESUT)",
  "Imo State University, Owerri (IMSU)",
  "University of Medical Sciences, Ondo (UNIMED)",
  "Abia State University, Uturu (ABSU)",
  "Kwara State University, Malete (KWASU)",
];

const privateUnis = [
  "Babcock University, Ilishan-Remo",
  "Afe Babalola University, Ado-Ekiti (ABUAD)",
  "Covenant University, Ota",
  "Bowen University, Iwo",
  "Lead City University, Ibadan",
  "Redeemer’s University, Ede",
  "Bells University of Technology, Ota",
  "Pan-Atlantic University, Lagos",
  "Caleb University, Imota",
  "Nile University of Nigeria, Abuja",
  "Baze University, Abuja",
  "Veritas University, Abuja",
  "Ajayi Crowther University, Oyo",
  "Madonna University, Elele / Okija",
  "Benson Idahosa University, Benin City",
  "Igbinedion University, Okada",
  "Crawford University, Igbesa",
  "Chrisland University, Abeokuta",
  "Mountain Top University, Ogun State",
  "Godfrey Okoye University, Enugu",
];

const faqs = [
  {
    question: "How many Nigerian universities accept JUPEB for Direct Entry?",
    answer: "Over 70% of federal, state, and private universities in Nigeria accept JUPEB results for 200-level Direct Entry admission—including founding universities like UNILAG, OAU, UNN, UNIBEN, and UNIPORT, plus almost all state and private institutions.",
  },
  {
    question: "How does the JUPEB 16-point grading system work?",
    answer: "Each of your 3 A-Level subjects carries up to 5 points (A = 5, B = 4, C = 3, D = 2, E = 1, F = 0). Passing all three subjects without an F adds a +1 bonus point, making 16 points the maximum score.",
  },
  {
    question: "Do I still need JAMB Direct Entry form after JUPEB?",
    answer: "Yes. After passing JUPEB, candidates purchase the official JAMB Direct Entry (DE) form, upload their JUPEB certificate and O-Level results, and participate in their chosen university’s Direct Entry screening.",
  },
  {
    question: "Can I use JUPEB for Medicine, Nursing, Law, or Engineering?",
    answer: "Yes. Federal and state universities regularly admit JUPEB candidates into 200 Level for MBBS, Nursing, Pharmacy, Law, and Engineering. Competitive courses typically require 12–15 points alongside five O-Level credits in English, Maths, and core subjects.",
  },
];

const JupebUniversities = () => {
  const [search, setSearch] = useState("");

  const filterList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (list: string[]) => (q ? list.filter((u) => u.toLowerCase().includes(q)) : list);
  }, [search]);

  const fList = filterList(federalUnis);
  const sList = filterList(stateUnis);
  const pList = filterList(privateUnis);

  return (
    <>
      <SEOHead
        title={`Universities Accepting JUPEB in Nigeria ${YEAR} – Complete Direct Entry List`}
        description="Complete updated directory of federal, state, and private universities accepting JUPEB for 200-level Direct Entry admission in Nigeria, plus point cut-offs."
        canonical="https://www.ijmb.info/universities-accepting-jupeb"
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Universities Accepting JUPEB" }]} />

      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-6">
            List of Universities Accepting JUPEB for Direct Entry ({YEAR})
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            The <strong>Joint Universities Preliminary Examinations Board (JUPEB)</strong> is officially approved by the Federal Government and NUC.
            Graduates qualify for <strong>200-level Direct Entry admission</strong> across Nigeria’s leading federal, state, and private universities—including founding consortium institutions across the South and North-Central.
          </p>

          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2 text-indigo-900">
              <AlertCircle size={20} /> Cut-Off Points &amp; JAMB DE Rule
            </h2>
            <p className="text-indigo-900/85 text-sm leading-relaxed mb-0">
              JUPEB uses a <strong>16-point scale</strong> (maximum 15 from 3 subjects + 1 bonus point). While many Sciences, Arts, and Education courses accept <strong>6–10 points</strong>,
              Medicine, Pharmacy, Nursing, and Law typically demand <strong>12–15 points</strong>. You must also register for the annual <strong>JAMB Direct Entry (DE)</strong> e-PIN without sitting UTME.
            </p>
          </div>

          <div className="relative max-w-md mb-10">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search university name (e.g. UNILAG, UNN, LASU, Babcock)..."
              className="pl-10"
            />
          </div>

          <h2 className="text-2xl font-heading font-bold mt-8 mb-4 flex items-center gap-2">
            <GraduationCap className="text-indigo-700" /> Federal Universities Accepting JUPEB ({fList.length})
          </h2>
          <div className="grid sm:grid-cols-2 gap-3 mb-10">
            {fList.map((uni) => (
              <div key={uni} className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg text-sm border hover:border-indigo-300 transition-colors">
                <CheckCircle size={16} className="text-indigo-600 flex-shrink-0" />
                <span>{uni}</span>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-heading font-bold mt-8 mb-4 flex items-center gap-2">
            <BookOpen className="text-indigo-700" /> State Universities Accepting JUPEB ({sList.length})
          </h2>
          <div className="grid sm:grid-cols-2 gap-3 mb-10">
            {sList.map((uni) => (
              <div key={uni} className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg text-sm border hover:border-indigo-300 transition-colors">
                <CheckCircle size={16} className="text-indigo-600 flex-shrink-0" />
                <span>{uni}</span>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-heading font-bold mt-8 mb-4 flex items-center gap-2">
            <GraduationCap className="text-indigo-700" /> Private Universities Accepting JUPEB ({pList.length})
          </h2>
          <div className="grid sm:grid-cols-2 gap-3 mb-12">
            {pList.map((uni) => (
              <div key={uni} className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg text-sm border hover:border-indigo-300 transition-colors">
                <CheckCircle size={16} className="text-indigo-600 flex-shrink-0" />
                <span>{uni}</span>
              </div>
            ))}
          </div>

          <div className="bg-muted/40 border rounded-xl p-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-heading font-bold text-lg">Ready to Start JUPEB?</h3>
              <p className="text-sm text-muted-foreground">Study centres active across all 36 states + FCT Abuja.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register?programme=jupeb" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-700 text-white font-semibold text-sm hover:bg-indigo-800">
                Apply for JUPEB <ArrowRight size={15} />
              </Link>
              <Link href="/universities-accepting-ijmb" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border bg-background font-semibold text-sm hover:bg-muted">
                Compare IJMB Universities
              </Link>
            </div>
          </div>

          <InternalLinks exclude="/universities-accepting-jupeb" />
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <CTASection />
    </>
  );
};

export default JupebUniversities;
