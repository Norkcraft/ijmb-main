'use client';

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import SEOHead from "@/components/SEOHead";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import InternalLinks from "@/components/InternalLinks";
import { RegistrationClosingSection } from "@/components/RegistrationClosingCampaign";
import StudentExperienceGallery from "@/components/StudentExperienceGallery";
import classroomLearning from "@/assets/01-ijmb-classroom-learning.png";
import campusLife from "@/assets/03-ijmb-campus-student-life.png";
import studentsArriving from "@/assets/08-ijmb-students-arriving-for-class.png";
import ijmbLogo from "@/assets/ijmb-logo.jpeg";
import jupebLogo from "@/assets/jupeb-logo.png";
import { useScrollReveal, useCountUp } from "@/hooks/useScrollReveal";
import { useAuth } from "@/contexts/AuthContext";
import {
  GraduationCap,
  CheckCircle,
  BookOpen,
  Users,
  ArrowRight,
  MapPin,
  Star,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Play,
} from "lucide-react";

const yr = new Date().getFullYear();
const YEAR = `${yr}/${yr + 1}`;

const stats = [
  { value: 200, suffix: "+", label: "Universities Nationwide" },
  { value: 50, suffix: "K+", label: "Students Enrolled" },
  { value: 95, suffix: "%", label: "Admission Success Rate" },
  { value: 36, suffix: "+ FCT", label: "States Covered Nationwide" },
];

const trustPoints = [
  "Federal Government Recognised",
  "Moderated by ABU Zaria (IJMB) & National Board (JUPEB)",
  "Accepted by 200+ Nigerian Universities",
  "Direct Entry into 200 Level Without UTME",
];

const benefits = [
  {
    icon: GraduationCap,
    title: "Enter at 200 Level",
    desc: "Bypass 100 level entirely. Your IJMB or JUPEB A-Level result places you directly into second year at university.",
  },
  {
    icon: CheckCircle,
    title: "No UTME Required",
    desc: "Both IJMB and JUPEB qualify you for Direct Entry admission without sitting for annual UTME examinations.",
  },
  {
    icon: BookOpen,
    title: "200+ Partner Universities",
    desc: "Recognised by federal, state, and private universities across Nigeria that accept Direct Entry candidates.",
  },
  {
    icon: Users,
    title: "Study Centres Nationwide",
    desc: "Accredited IJMB centres and JUPEB centres across all 36 states and FCT Abuja with experienced tutors.",
  },
];

const publicSteps = [
  {
    num: "01",
    title: "Choose Programme & Apply",
    desc: "Select IJMB or JUPEB, create your portal account, enter your academic details, and upload your O-Level result and passport photo.",
  },
  {
    num: "02",
    title: "Pay the Form Fee",
    desc: "Pay the ₦10,000 (IJMB) or ₦20,000 (JUPEB) registration form fee securely online to submit your application for review.",
  },
  {
    num: "03",
    title: "Get Admitted & Resume",
    desc: "Receive your admission letter, confirm your accredited study centre, and begin your 9-month A-Level programme.",
  },
];

const testimonials = [
  {
    name: "Aisha Mohammed",
    uni: "Ahmadu Bello University, Zaria",
    course: "Medicine & Surgery",
    quote:
      "IJMB provided a clear and credible path into 200 level. The registration process was seamless and the programme is genuinely well-structured.",
  },
  {
    name: "Chidi Okonkwo",
    uni: "University of Lagos",
    course: "Computer Science",
    quote:
      "From registration to admission, everything was handled professionally. I gained direct entry and have not looked back since.",
  },
  {
    name: "Fatima Ibrahim",
    uni: "University of Ilorin",
    course: "Law",
    quote:
      "I had concerns about acceptance, but my admission letter put every doubt to rest. Direct Entry A-Level is respected across Nigerian universities.",
  },
  {
    name: "Samuel Adeyemi",
    uni: "University of Ibadan",
    course: "Economics",
    quote:
      "The direct entry route saved me time and gave me a stronger academic foundation than I expected.",
  },
  {
    name: "Blessing Okoro",
    uni: "University of Benin",
    course: "Pharmacy",
    quote:
      "A legitimate, structured programme with real outcomes. My university placement was confirmed within weeks of completing the process.",
  },
];

const faqs = [
  {
    question: "What are IJMB and JUPEB?",
    answer:
      "IJMB (Interim Joint Matriculation Board, moderated by ABU Zaria) and JUPEB (Joint Universities Preliminary Examinations Board) are nationally recognised Advanced Level (A-Level) programmes that qualify candidates for Direct Entry admission into 200 level of Nigerian universities without writing UTME.",
  },
  {
    question: "Are IJMB and JUPEB recognised by Nigerian universities?",
    answer:
      "Yes. Both IJMB and JUPEB are recognised by the Federal Government of Nigeria and accepted by over 200 federal, state, and private universities for 200-level Direct Entry admission.",
  },
  {
    question: "What is the difference between IJMB and JUPEB?",
    answer:
      "IJMB is moderated by Ahmadu Bello University (ABU) Zaria with a ₦10,000 form fee and ₦350,000 tuition, while JUPEB is coordinated by the Joint Universities Preliminary Examinations Board across all 36 states & FCT with a ₦20,000 form fee and ₦500,000 tuition. Both run for one academic session and lead to 200-level Direct Entry.",
  },
  {
    question: "Who can register for IJMB or JUPEB?",
    answer:
      "Any candidate with at least 5 O-Level credits (WAEC, NECO, or NABTEB) including English Language and Mathematics can apply. Candidates awaiting O-Level results may also register.",
  },
  {
    question: "How long do the IJMB and JUPEB programmes run?",
    answer:
      "Both programmes run for approximately 9 months (one academic session). After lectures and practicals, candidates sit for the national A-Level examination for Direct Entry placement.",
  },
  {
    question: "Do I need JAMB UTME for IJMB or JUPEB?",
    answer:
      "No UTME score is needed to enrol for IJMB or JUPEB. After passing your A-Level exams, you only purchase a JAMB Direct Entry form to process your 200-level university admission.",
  },
  {
    question: "How much are IJMB and JUPEB fees?",
    answer:
      "For IJMB: form fee is ₦10,000, acceptance is ₦30,000, and tuition is ₦350,000. For JUPEB: form fee is ₦20,000, acceptance is ₦30,000, and standard tuition is ₦500,000. Optional hostel accommodation is ₦150,000 per session.",
  },
  {
    question: "Can I use IJMB or JUPEB for Medicine, Law, or Engineering?",
    answer:
      "Yes. Over 200 Nigerian universities accept strong IJMB and JUPEB grades for competitive courses including Medicine & Surgery, Law, Engineering, Pharmacy, Nursing, and Computer Science.",
  },
];

const StatItem = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const countRef = useCountUp(value);
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6 shadow-[0_8px_24px_rgba(11,54,36,0.04)]">
      <div className="text-3xl font-heading font-extrabold text-primary lg:text-4xl">
        <span ref={countRef as React.RefObject<HTMLSpanElement>}>0</span>
        {suffix}
      </div>
      <div className="mt-1.5 text-sm font-medium text-muted-foreground">{label}</div>
    </div>
  );
};

const Index = () => {
  const { user, profile } = useAuth();
  const isStudent = user && profile?.role !== 'super_admin' && profile?.role !== 'coordinator';
  const displayName = profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there';

  const heroRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useScrollReveal<HTMLDivElement>({ children: true, stagger: 0.1 });
  const stepsRef = useScrollReveal<HTMLDivElement>({ children: true, stagger: 0.12 });
  const whatIsRef = useScrollReveal<HTMLDivElement>({ y: 24 });
  const centresRef = useScrollReveal<HTMLDivElement>({ y: 24 });

  // Testimonials slider
  const [activeIdx, setActiveIdx] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (idx: number, dir: 'left' | 'right') => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setActiveIdx(idx);
        setAnimating(false);
      }, 300);
    },
    [animating]
  );

  const prev = useCallback(() => {
    const idx = (activeIdx - 1 + testimonials.length) % testimonials.length;
    goTo(idx, 'left');
  }, [activeIdx, goTo]);

  const next = useCallback(() => {
    const idx = (activeIdx + 1) % testimonials.length;
    goTo(idx, 'right');
  }, [activeIdx, goTo]);

  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      setActiveIdx((p) => (p + 1) % testimonials.length);
    }, 5500);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, []);

  // Subtle hero entrance animation
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = heroRef.current;
    if (!el) return;

    const badge = el.querySelector('.hero-badge');
    const h1 = el.querySelector('h1');
    const p = el.querySelector('.hero-desc');
    const btns = el.querySelector('.hero-btns');
    const visual = el.querySelector('.hero-visual');

    gsap.set([badge, h1, p, btns, visual], { opacity: 0, y: 20 });
    gsap.to(badge, { opacity: 1, y: 0, duration: 0.45, delay: 0.05, ease: 'power3.out' });
    gsap.to(h1, { opacity: 1, y: 0, duration: 0.55, delay: 0.15, ease: 'power3.out' });
    gsap.to(p, { opacity: 1, y: 0, duration: 0.55, delay: 0.25, ease: 'power3.out' });
    gsap.to(btns, { opacity: 1, y: 0, duration: 0.55, delay: 0.35, ease: 'power3.out' });
    gsap.to(visual, { opacity: 1, y: 0, duration: 0.65, delay: 0.2, ease: 'power3.out' });
  }, []);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: "IJMB & JUPEB Info",
        url: "https://www.ijmb.info",
        logo: "https://www.ijmb.info/ijmb-logo.jpeg",
        description: "Nigeria's unified IJMB and JUPEB registration and Direct Entry admissions portal",
        sameAs: ["https://facebook.com/ijmbinfo", "https://twitter.com/ijmbinfo"],
        address: {
          "@type": "PostalAddress",
          addressCountry: "NG",
        },
      },
      {
        "@type": "WebSite",
        name: "IJMB & JUPEB Info",
        url: "https://www.ijmb.info",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://www.ijmb.info/search?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <SEOHead
        title={`IJMB & JUPEB Registration Nigeria ${YEAR} – Gain 200 Level Admission`}
        description={`Register for IJMB or JUPEB programmes in Nigeria. Gain direct entry admission into 200 level without UTME. Apply for the ${YEAR} session now.`}
        canonical="https://www.ijmb.info"
        keywords="IJMB registration Nigeria, JUPEB registration Nigeria, IJMB and JUPEB, direct entry admission, 200 level without UTME"
        schema={schema}
      />

      {/* Logged-in student banner */}
      {isStudent && (
        <div className="bg-primary text-primary-foreground px-4 py-3">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <span className="text-lg">🎓</span>
              <span>
                Welcome back, <strong>{displayName}</strong>! You&apos;re logged in as a student.
              </span>
            </div>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-bold hover:opacity-90 transition-opacity shrink-0"
            >
              <LayoutDashboard size={15} />
              Go to My Dashboard
            </Link>
          </div>
        </div>
      )}

      {/* Airy Editorial 2-Column Hero */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-[#f2f9f5] via-background to-background">
        <div className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

        <div ref={heroRef} className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
            {/* Left Copy */}
            <div>
              <div className="hero-badge mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-bold text-primary shadow-sm">
                <span className="flex items-center -space-x-1">
                  <Image
                    src={ijmbLogo}
                    alt="IJMB Seal"
                    width={22}
                    height={22}
                    className="h-5 w-5 rounded-full object-cover ring-1 ring-white"
                  />
                  <Image
                    src={jupebLogo}
                    alt="JUPEB Seal"
                    width={22}
                    height={22}
                    className="h-5 w-5 rounded-full object-cover ring-1 ring-white"
                  />
                </span>
                <span>{YEAR} IJMB &amp; JUPEB Admissions Open</span>
              </div>

              <h1 className="font-display mb-5 text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem]">
                IJMB &amp; JUPEB Registration {YEAR} —{" "}
                <span className="text-primary">200 Level Without UTME</span>
              </h1>

              <p className="hero-desc mb-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Gain Direct Entry admission into 200 level at 200+ Nigerian universities through Nigeria&apos;s trusted A-Level programmes —{" "}
                <strong className="font-semibold text-foreground">IJMB</strong> (moderated by ABU Zaria) and{" "}
                <strong className="font-semibold text-foreground">JUPEB</strong> (nationwide across all 36 states &amp; FCT).
              </p>

              <div className="hero-btns flex flex-col gap-3 sm:flex-row sm:items-center">
                {isStudent ? (
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-extrabold cta-gradient text-accent-foreground transition-all"
                  >
                    <LayoutDashboard size={18} /> Go to My Dashboard
                  </Link>
                ) : (
                  <Link
                    href="/register"
                    className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-extrabold cta-gradient text-accent-foreground transition-all"
                  >
                    Register Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
                <Link
                  href="/ijmb-vs-jupeb"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-white px-6 py-4 text-base font-bold text-foreground shadow-sm transition-all hover:border-primary/30 hover:bg-secondary/60"
                >
                  Compare IJMB vs JUPEB
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle size={15} className="text-primary" /> No UTME Required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle size={15} className="text-primary" /> 200+ Universities
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle size={15} className="text-primary" /> All 36 States &amp; FCT
                </span>
              </div>
            </div>

            {/* Right Framed Photo & Dual Programme Cards */}
            <div className="hero-visual">
              <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-white shadow-[0_24px_60px_rgba(11,54,36,0.12)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={studentsArriving}
                    alt="IJMB and JUPEB students arriving for A-Level lectures"
                    fill
                    priority
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="relative z-10 mt-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:-mt-8 sm:px-4">
                <Link
                  href="/register?programme=ijmb"
                  className="flex items-center gap-3 rounded-2xl border border-border/80 bg-white p-3.5 shadow-lg shadow-black/[0.06] transition-all hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <Image
                    src={ijmbLogo}
                    alt="IJMB Logo"
                    width={42}
                    height={42}
                    className="h-10 w-10 shrink-0 rounded-xl object-cover ring-1 ring-primary/15"
                  />
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-extrabold text-foreground leading-tight">IJMB Programme</p>
                    <p className="text-xs font-medium text-muted-foreground truncate">ABU Zaria · Form ₦10,000</p>
                  </div>
                </Link>

                <Link
                  href="/register?programme=jupeb"
                  className="flex items-center gap-3 rounded-2xl border border-indigo-200/80 bg-white p-3.5 shadow-lg shadow-black/[0.06] transition-all hover:-translate-y-0.5 hover:border-indigo-400"
                >
                  <Image
                    src={jupebLogo}
                    alt="JUPEB Logo"
                    width={42}
                    height={42}
                    className="h-10 w-10 shrink-0 rounded-xl object-cover ring-1 ring-indigo-200"
                  />
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-extrabold text-foreground leading-tight">JUPEB Programme</p>
                    <p className="text-xs font-medium text-indigo-700 truncate">36 States &amp; FCT · Form ₦20,000</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Metrics & Trust Strip */}
      <section className="border-b border-border/60 bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <StatItem key={s.label} {...s} />
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 border-t border-border/60 pt-6 text-xs sm:text-sm text-muted-foreground">
            {trustPoints.map((label) => (
              <div key={label} className="flex items-center gap-2 font-medium text-foreground/80">
                <CheckCircle size={14} className="text-primary flex-shrink-0" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Programmes: IJMB & JUPEB */}
      <section className="border-b border-border/60 bg-secondary/35 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Direct Entry Admissions {YEAR}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Choose Your A-Level Direct Entry Programme
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Apply for either IJMB or JUPEB on one unified portal and secure 200-level university admission without UTME.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7 lg:gap-8">
            {/* IJMB Card */}
            <div className="rounded-3xl border border-border/80 bg-card p-7 sm:p-9 shadow-sm flex flex-col justify-between gap-7">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5">
                    <Image
                      src={ijmbLogo}
                      alt="IJMB Official Seal"
                      width={52}
                      height={52}
                      className="h-12 w-12 rounded-xl object-cover ring-1 ring-primary/20 bg-white shrink-0"
                    />
                    <div>
                      <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800">
                        IJMB Programme
                      </span>
                      <p className="text-xs font-semibold text-primary mt-1">Form Fee: ₦10,000</p>
                    </div>
                  </div>
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">Interim Joint Matriculation Board</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  Moderated by Ahmadu Bello University (ABU) Zaria and accepted by over 200 federal, state, and private universities across Nigeria.
                </p>
                <ul className="space-y-2.5 text-sm text-foreground/85">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={16} className="text-primary shrink-0" /> 10 Accredited IJMB Study Centres
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={16} className="text-primary shrink-0" /> ₦350,000 Tuition · ₦30,000 Acceptance
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={16} className="text-primary shrink-0" /> 9-Month Intensive A-Level Curriculum
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/register?programme=ijmb"
                  className="inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-sm font-bold cta-gradient text-accent-foreground"
                >
                  Apply for IJMB <ArrowRight size={15} />
                </Link>
                <Link
                  href="/ijmb-registration"
                  className="inline-flex items-center rounded-full border border-border px-5 py-3 text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  IJMB Details
                </Link>
              </div>
            </div>

            {/* JUPEB Card */}
            <div className="rounded-3xl border border-indigo-200/90 bg-card p-7 sm:p-9 shadow-sm flex flex-col justify-between gap-7">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5">
                    <Image
                      src={jupebLogo}
                      alt="JUPEB Official Seal"
                      width={52}
                      height={52}
                      className="h-12 w-12 rounded-xl object-cover ring-1 ring-indigo-200 bg-white shrink-0"
                    />
                    <div>
                      <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-100 px-3 py-0.5 text-xs font-bold text-indigo-800">
                        JUPEB Programme
                      </span>
                      <p className="text-xs font-semibold text-indigo-700 mt-1">Form Fee: ₦20,000</p>
                    </div>
                  </div>
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">
                  Joint Universities Preliminary Examinations Board
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  Nationally recognised A-Level Direct Entry pathway available across all 36 states of Nigeria and FCT Abuja for 200-level admission.
                </p>
                <ul className="space-y-2.5 text-sm text-foreground/85">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={16} className="text-indigo-600 shrink-0" /> Centres in All 36 States + FCT Abuja
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={16} className="text-indigo-600 shrink-0" /> ₦500,000 Tuition · ₦30,000 Acceptance
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={16} className="text-indigo-600 shrink-0" /> Accepted by Top Federal &amp; State Universities
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/register?programme=jupeb"
                  className="inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-sm font-bold bg-indigo-700 text-white hover:bg-indigo-800 transition-colors"
                >
                  Apply for JUPEB <ArrowRight size={15} />
                </Link>
                <Link
                  href="/jupeb-registration"
                  className="inline-flex items-center rounded-full border border-border px-5 py-3 text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  JUPEB Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About IJMB & JUPEB */}
      <section className="section-padding">
        <div ref={whatIsRef} className="max-w-7xl mx-auto">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
                About the Programmes
              </p>
              <h2 className="font-display mb-6 text-3xl sm:text-4xl font-bold leading-tight lg:text-5xl">
                What Are <span className="text-primary">IJMB &amp; JUPEB</span>?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong className="text-foreground">IJMB</strong> (Interim Joint Matriculation Board, moderated by ABU Zaria) and{" "}
                <strong className="text-foreground">JUPEB</strong> (Joint Universities Preliminary Examinations Board) are Nigeria&apos;s two premier Advanced Level programmes for gaining{" "}
                <strong className="text-foreground">200-level Direct Entry admission without writing UTME</strong>.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Both programmes run for one academic session (approximately nine months). You study three A-Level subjects tailored to your chosen university course, sit the final national examination, and enter directly into second year across 200+ Nigerian universities.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/ijmb-vs-jupeb"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Compare IJMB vs JUPEB <ArrowRight size={15} />
                </Link>
                <Link
                  href="/ijmb-admission-requirements"
                  className="inline-flex items-center rounded-full border border-border px-5 py-3 text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  View Entry Requirements
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/70 shadow-[0_20px_50px_rgba(11,54,36,0.1)]">
              <Image
                src={classroomLearning}
                alt="IJMB and JUPEB students learning together in a classroom"
                fill
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Direct Entry */}
      <section className="section-alt section-padding relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Why Direct Entry</p>
            <h2 className="font-display mb-4 text-3xl sm:text-4xl font-bold leading-tight lg:text-5xl">
              Why Choose IJMB or JUPEB Over UTME?
            </h2>
            <p className="max-w-2xl text-muted-foreground leading-relaxed">
              Both A-Level pathways give you a faster, more reliable route to university admission in Nigeria — without the annual JAMB bottleneck.
            </p>
          </div>
          <div ref={benefitsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="card-elevated group p-6 lg:p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <b.icon className="text-primary transition-colors group-hover:text-white" size={22} />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Register */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">How It Works</p>
            <h2 className="font-display mb-4 text-3xl sm:text-4xl font-bold leading-tight lg:text-5xl">
              How to Register for {YEAR} Admission
            </h2>
            <p className="max-w-2xl text-muted-foreground leading-relaxed">
              Complete these three simple steps online to apply for IJMB or JUPEB and begin your Direct Entry journey today.
            </p>
          </div>
          <div ref={stepsRef} className="grid sm:grid-cols-3 gap-6 lg:gap-8">
            {publicSteps.map((s, i) => (
              <div key={s.num} className="card-elevated relative p-7 text-left lg:p-8">
                {i < publicSteps.length - 1 && (
                  <div className="absolute -right-3 top-12 hidden h-px w-6 bg-primary/15 sm:block lg:-right-4 lg:w-8" />
                )}
                <div className="mb-5 inline-flex h-10 min-w-10 items-center justify-center rounded-full bg-primary px-3 font-heading text-sm font-extrabold text-primary-foreground">
                  {s.num}
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-4 font-extrabold cta-gradient text-accent-foreground transition-all"
            >
              Start Registration <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <RegistrationClosingSection />

      {/* Video Tutorial */}
      <section className="section-alt section-padding relative overflow-hidden">
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Play size={14} className="fill-primary" />
            Watch How It Works
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
            How to Register on the Portal
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            Follow this step-by-step video tutorial to complete your IJMB or JUPEB application in minutes.
          </p>
          <div className="max-w-sm mx-auto rounded-2xl overflow-hidden shadow-2xl border border-border/60 bg-black ring-1 ring-black/5">
            <video
              controls
              playsInline
              preload="none"
              poster="/registration-tutorial-poster.jpg"
              className="w-full"
            >
              <source src="/registration-tutorial.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            Need help? Call or WhatsApp us for assistance with your registration.
          </p>
        </div>
      </section>

      <StudentExperienceGallery />

      {/* Testimonials Slider */}
      <section className="section-padding overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Student Outcomes</p>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">What Our Students Say</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Testimonials from students admitted to Nigerian universities through our Direct Entry programmes.
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-lg">
              <div
                key={activeIdx}
                className={`p-7 sm:p-10 md:p-14 transition-all duration-300 ${
                  animating
                    ? direction === 'right'
                      ? 'opacity-0 translate-x-6'
                      : 'opacity-0 -translate-x-6'
                    : 'opacity-100 translate-x-0'
                }`}
              >
                <div className="text-7xl font-serif leading-none text-primary/10 mb-2 select-none">&ldquo;</div>
                <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-light mb-9 max-w-2xl italic">
                  {testimonials[activeIdx].quote}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 text-primary flex items-center justify-center font-bold text-sm flex-shrink-0 ring-2 ring-primary/10">
                      {testimonials[activeIdx].name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonials[activeIdx].name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[activeIdx].course} &mdash; {testimonials[activeIdx].uni}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} className="fill-amber-400 text-amber-400 drop-shadow-sm" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 sm:left-0 sm:-translate-x-5 w-10 h-10 rounded-full bg-background/95 border border-border/70 shadow-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 sm:right-0 sm:translate-x-5 w-10 h-10 rounded-full bg-background/95 border border-border/70 shadow-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > activeIdx ? 'right' : 'left')}
                className={`rounded-full transition-all duration-300 ${
                  i === activeIdx
                    ? 'w-7 h-2.5 bg-primary shadow-sm'
                    : 'w-2.5 h-2.5 bg-border hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Centres Preview */}
      <section className="section-padding border-t border-border/60 bg-secondary/25">
        <div ref={centresRef} className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-border/70 shadow-xl">
              <Image
                src={campusLife}
                alt="IJMB and JUPEB students experiencing campus life"
                fill
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
                Nationwide Presence
              </p>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-5">
                IJMB &amp; JUPEB Study Centres Across Nigeria
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Study close to home with accredited <strong className="text-foreground">IJMB study centres</strong> (including Anambra, Kwara, Lagos, Abuja, and more) and{" "}
                <strong className="text-foreground">JUPEB centres across all 36 states &amp; FCT Abuja</strong>.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Every centre provides structured A-Level tuition, practical sessions, study materials, optional hostel accommodation, and dedicated exam preparation.
              </p>
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={18} className="text-primary" />
                  <p className="font-heading font-bold text-sm text-primary uppercase tracking-wide">
                    Available Study Centres
                  </p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Multiple accredited centres with accommodation are open for the current session. Choose your preferred state during registration.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/ijmb-centres-in-nigeria"
                  className="inline-flex items-center gap-2 px-6 py-3 font-bold text-sm rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-all group"
                >
                  IJMB Centres <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/jupeb-centres-in-nigeria"
                  className="inline-flex items-center gap-2 px-6 py-3 font-bold text-sm rounded-full bg-indigo-700 text-white hover:bg-indigo-800 transition-colors group"
                >
                  JUPEB Centres (36 States) <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean SEO Resource Directory */}
      <section className="py-12 sm:py-14 border-t border-border/60 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              Explore Direct Entry Guides &amp; Resources
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Quick links for IJMB and JUPEB fees, admission requirements, study centres, and accepting universities.
            </p>
          </div>
          <InternalLinks />
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <CTASection />
    </>
  );
};

export default Index;
