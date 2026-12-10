'use client';

import Link from "next/link";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { NIGERIA_STATES, NIGERIA_REGIONS } from "@/data/nigeriaLocations";
import { MapPin, CheckCircle, Search, School, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const cities = [
  "Anambra", "Ilorin", "Lagos", "Abuja", "Ibadan", "Port Harcourt", "Benin", "Kano", "Kaduna",
  "Jos", "Enugu", "Owerri", "Aba", "Uyo", "Akure", "Ado-Ekiti", "Abeokuta",
  "Osogbo", "Minna", "Lokoja", "Makurdi",
];

const faqs = [
  { question: "How many IJMB centres are in Nigeria?", answer: "There are numerous approved IJMB study centres spread across all 36 states of Nigeria and the FCT. New centres are approved regularly to meet the growing demand for the programme." },
  { question: "How do I choose the right IJMB centre?", answer: "Consider proximity to your home, the centre's track record, quality of lecturers, available facilities (laboratories and library), and the total fees charged including accommodation." },
  { question: "Can I change my IJMB centre after registration?", answer: "Transfer between centres is possible in some cases but must be approved by the IJMB national office. It is best to choose your preferred centre from the start to avoid administrative delays." },
  { question: "Are all IJMB centres accredited?", answer: "Not all centres claiming to offer IJMB are accredited. It is crucial to register through the official portal to ensure you are assigned to a genuine, accredited centre moderated by ABU Zaria." },
];

const Centres = () => (
  <>
    <SEOHead
      title={`IJMB Study Centres in Nigeria ${YEAR} – Official List of Accredited Centres`}
      description={`Find the complete list of accredited IJMB study centres in Nigeria for ${YEAR}. Locate approved centres in Lagos, Abuja, Ilorin, Port Harcourt and more.`}
      canonical="https://www.ijmb.info/ijmb-centres-in-nigeria"
      keywords="IJMB study centres in Nigeria, accredited IJMB centres, IJMB centres in Lagos, IJMB centres in Abuja, IJMB centres in Ilorin, official IJMB centres list"
    />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "IJMB Centres" }]} />

    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
           <div className="lg:col-span-8">
              <h1 className="text-3xl lg:text-5xl font-heading font-bold mb-6">
                IJMB Study Centres in Nigeria – Official Accredited List {YEAR}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                <strong>IJMB study centres in Nigeria</strong> are strategically located across the country to provide accessible quality education for students seeking direct entry admission into 200 level.
                Whether you are in the North, South, East, or West, there is an approved IJMB centre near you ready to help you achieve your university dreams.
              </p>

              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mb-10">
                 <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                   <CheckCircle className="text-primary" /> Why Register at an Accredited Centre?
                 </h2>
                 <p className="text-muted-foreground mb-4">
                   Registering at an accredited centre ensures your results are recognized by the Joint Admissions and Matriculation Board (JAMB) and the National Universities Commission (NUC).
                   Our platform connects you ONLY with fully accredited centres moderated by Ahmadu Bello University (ABU), Zaria.
                 </p>
                 <Link href="/register" className="text-primary font-bold hover:underline">
                   Start your registration now →
                 </Link>
              </div>

              <h2 className="text-2xl font-heading font-bold mt-10 mb-6">Find an IJMB Centre Near You</h2>
              <p className="text-muted-foreground mb-6">
                Select your preferred city below to view details about the IJMB programme in that location, including fees, address, and available subject combinations.
              </p>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
                {cities.map((city) => (
                  <Link
                    key={city}
                    href={`/ijmb-in-${city.toLowerCase().replace(/ /g, "-")}`}
                    className="group flex items-center justify-between px-5 py-4 bg-white border rounded-xl hover:border-primary hover:shadow-md transition-all"
                  >
                    <span className="font-medium flex items-center gap-2">
                      <MapPin size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                      {city}
                    </span>
                    <Search size={16} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>

              <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-5 mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-bold text-indigo-950">Looking for JUPEB across all 36 states &amp; FCT?</p>
                  <p className="text-sm text-indigo-900/80">Explore our nationwide JUPEB directory covering every Nigerian state.</p>
                </div>
                <Link href="/jupeb-centres-in-nigeria" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-800 shrink-0">
                  JUPEB 36-State Directory <ArrowRight size={14} />
                </Link>
              </div>

              <h2 className="text-2xl font-heading font-bold mt-10 mb-4">Browse IJMB Guides by All 36 States &amp; FCT</h2>
              <p className="text-muted-foreground mb-6 text-sm">
                Our 10 flagship physical IJMB campuses serve students nationwide—select any state below for nearby campus routing, accepting universities, and online registration steps.
              </p>
              <div className="space-y-6 mb-10">
                {NIGERIA_REGIONS.map((region) => (
                  <div key={region}>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">{region}</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                      {NIGERIA_STATES.filter((s) => s.region === region).map((st) => (
                        <Link
                          key={st.slug}
                          href={`/ijmb-in-${st.slug}`}
                          className="flex items-center justify-between px-3 py-2.5 border rounded-lg bg-card hover:border-primary/50 text-xs font-medium transition-colors"
                        >
                          <span className="truncate">{st.name}</span>
                          {st.hasDirectIjmbCentre && (
                            <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold shrink-0">Campus</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-heading font-bold mt-12 mb-4">How to Choose the Best IJMB Centre</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Choosing the right IJMB study centre is a critical decision that can influence your exam success. Consider these key factors when selecting your centre:
              </p>

              <div className="space-y-6 mb-10">
                 <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 font-bold text-primary">1</div>
                    <div>
                       <h3 className="font-bold text-lg">Accreditation Status</h3>
                       <p className="text-muted-foreground text-sm">Ensure the centre is officially approved by the IJMB national body. Unaccredited centres cannot register students for the final ABU examination.</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 font-bold text-primary">2</div>
                    <div>
                       <h3 className="font-bold text-lg">Academic Facilities</h3>
                       <p className="text-muted-foreground text-sm">Science students must check for functional laboratories (Physics, Chemistry, Biology). All students need a good library and conducive classrooms.</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 font-bold text-primary">3</div>
                    <div>
                       <h3 className="font-bold text-lg">Lecturer Quality</h3>
                       <p className="text-muted-foreground text-sm">Experienced lecturers who understand the IJMB syllabus and marking scheme significantly improve your chances of scoring 12+ points.</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 font-bold text-primary">4</div>
                    <div>
                       <h3 className="font-bold text-lg">Accommodation & Security</h3>
                       <p className="text-muted-foreground text-sm">If you are traveling from another state, choose a centre with secure, comfortable hostel accommodation within the premises or nearby.</p>
                    </div>
                 </div>
              </div>

              <h2 className="text-2xl font-heading font-bold mt-10 mb-4">IJMB Centre Fees Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To get started with IJMB, all you need to pay is the registration form fee. Tuition and accommodation fees vary by centre and location.
              </p>

              <div className="flex justify-center mb-4">
                <div className="border-2 border-primary rounded-2xl shadow-md p-8 text-center max-w-xs w-full bg-white">
                  <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3 font-medium">Registration Form Fee</p>
                  <div className="text-4xl font-extrabold text-primary mb-3">₦10,000</div>
                  <p className="text-muted-foreground text-sm">One-time payment to start your application</p>
                </div>
              </div>

              <p className="text-sm text-center text-muted-foreground mt-3">
                For tuition and accommodation fees,{" "}
                <a href="mailto:support@ijmb.info" className="text-primary font-semibold underline hover:opacity-80 transition-opacity">
                  email us at support@ijmb.info
                </a>
              </p>

              <InternalLinks exclude="/ijmb-centres-in-nigeria" />
           </div>

           <div className="lg:col-span-4 space-y-8">
              <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                       <School className="text-primary" /> Popular Centres
                    </CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    <Link href="/ijmb-in-anambra" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                       <h4 className="font-bold text-primary">Anambra City Centre</h4>
                       <p className="text-xs text-muted-foreground">Awka, Anambra State • New Centre</p>
                    </Link>
                    <Link href="/ijmb-in-ilorin" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                       <h4 className="font-bold text-primary">Ilorin Centre</h4>
                       <p className="text-xs text-muted-foreground">Kwara State • Excellent Science Labs</p>
                    </Link>
                    <Link href="/ijmb-in-lagos" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                       <h4 className="font-bold text-primary">Lagos Centre</h4>
                       <p className="text-xs text-muted-foreground">Ikeja/Palm Grove • Modern Facilities</p>
                    </Link>
                    <Link href="/ijmb-in-abuja" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                       <h4 className="font-bold text-primary">Abuja Centre</h4>
                       <p className="text-xs text-muted-foreground">Gwagwalada • Serene Environment</p>
                    </Link>
                 </CardContent>
              </Card>

              <div className="bg-secondary p-6 rounded-xl sticky top-24">
                 <h3 className="font-bold text-xl mb-2">Need Help Choosing?</h3>
                 <p className="text-muted-foreground text-sm mb-4">
                    Our admission officers can help you select the best centre based on your location, budget, and intended course of study.
                 </p>
                 <Link href="/contact" className="block w-full py-3 text-center bg-white border border-input rounded-lg font-bold hover:bg-gray-50 transition-colors">
                    Contact Support
                 </Link>
              </div>
           </div>
        </div>
      </div>
    </section>

    <FAQSection faqs={faqs} />
    <CTASection />
  </>
);

export default Centres;
