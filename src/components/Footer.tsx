'use client';

import Link from "next/link";
import Image from "next/image";
import ijmbLogo from "@/assets/ijmb-logo.jpeg";
import jupebLogo from "@/assets/jupeb-logo.png";

const Footer = () => (
  <footer className="relative overflow-hidden bg-[#061d14] text-primary-foreground">
    <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_0.75fr_0.85fr] lg:gap-12 lg:pb-16">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-1.5 rounded-xl bg-white/95 p-1 ring-1 ring-white/20">
              <Image src={ijmbLogo} alt="IJMB Logo" width={40} height={40} className="h-9 w-9 rounded-lg object-cover" />
              <Image src={jupebLogo} alt="JUPEB Logo" width={40} height={40} className="h-9 w-9 rounded-lg object-cover" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg block leading-none">IJMB &amp; JUPEB Info</span>
              <span className="text-xs opacity-60 font-medium">Direct Entry Registration Portal</span>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-6 text-white/60">
            Your trusted portal for IJMB &amp; JUPEB registration, requirements, and updates across all 36 Nigerian states and FCT Abuja.
            Gain Direct Entry admission into 200 Level without UTME.
          </p>
        </div>
        <div>
          <h3 className="mb-5 font-heading text-sm font-extrabold uppercase tracking-[0.12em] text-white">Programmes</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/ijmb-registration" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB Registration</Link></li>
            <li><Link href="/jupeb-registration" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">JUPEB Registration</Link></li>
            <li><Link href="/ijmb-vs-jupeb" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB vs JUPEB</Link></li>
            <li><Link href="/ijmb-fees" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB Fees</Link></li>
            <li><Link href="/jupeb-fees" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">JUPEB Fees</Link></li>
            <li><Link href="/universities-accepting-ijmb" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB Universities</Link></li>
            <li><Link href="/universities-accepting-jupeb" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">JUPEB Universities</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-5 font-heading text-sm font-extrabold uppercase tracking-[0.12em] text-white">Resources</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/jupeb-centres-in-nigeria" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">JUPEB Centres (36 States)</Link></li>
            <li><Link href="/ijmb-centres-in-nigeria" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB Study Centres</Link></li>
            <li><Link href="/blog" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">Blog &amp; Guides</Link></li>
            <li><Link href="/ijmb-vs-jamb" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB vs JAMB</Link></li>
            <li><Link href="/faq" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">FAQ</Link></li>
            <li><Link href="/contact" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">Contact Us</Link></li>
            <li><Link href="/login" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">Student Login</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-5 font-heading text-sm font-extrabold uppercase tracking-[0.12em] text-white">Top Locations</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/ijmb-in-anambra" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB in Anambra</Link></li>
            <li><Link href="/ijmb-in-ilorin" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB in Ilorin</Link></li>
            <li><Link href="/ijmb-in-lagos" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB in Lagos</Link></li>
            <li><Link href="/ijmb-in-abuja" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">IJMB in Abuja</Link></li>
            <li><Link href="/jupeb-in-lagos" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">JUPEB in Lagos</Link></li>
            <li><Link href="/jupeb-in-abuja" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">JUPEB in Abuja</Link></li>
            <li><Link href="/jupeb-in-rivers" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">JUPEB in Rivers</Link></li>
            <li><Link href="/jupeb-in-enugu" className="opacity-70 hover:opacity-100 hover:translate-x-1 inline-block transition-all">JUPEB in Enugu</Link></li>
          </ul>
        </div>
      </div>
      <div className="pt-7 text-center text-sm text-white/45 sm:text-left">
        <p>&copy; {new Date().getFullYear()} IJMB &amp; JUPEB Info. All rights reserved. | <Link href="/about" className="underline hover:opacity-100 transition-opacity">About</Link> | <Link href="/contact" className="underline hover:opacity-100 transition-opacity">Contact Us</Link></p>
      </div>
    </div>
  </footer>
);

export default Footer;
