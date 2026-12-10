'use client';

import Link from "next/link";

const links = [
  { label: "IJMB Registration", href: "/ijmb-registration" },
  { label: "JUPEB Registration", href: "/jupeb-registration" },
  { label: "IJMB vs JUPEB", href: "/ijmb-vs-jupeb" },
  { label: "IJMB Requirements", href: "/ijmb-admission-requirements" },
  { label: "JUPEB Requirements", href: "/jupeb-admission-requirements" },
  { label: "IJMB Fees", href: "/ijmb-fees" },
  { label: "JUPEB Fees", href: "/jupeb-fees" },
  { label: "IJMB Centres", href: "/ijmb-centres-in-nigeria" },
  { label: "JUPEB Centres (36 States)", href: "/jupeb-centres-in-nigeria" },
  { label: "IJMB Universities", href: "/universities-accepting-ijmb" },
  { label: "JUPEB Universities", href: "/universities-accepting-jupeb" },
];

const InternalLinks = ({ exclude }: { exclude?: string }) => (
  <div className="flex flex-wrap gap-2 mt-8">
    {links
      .filter((l) => l.href !== exclude)
      .map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className="px-4 py-2 text-sm font-medium bg-secondary text-secondary-foreground rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          {l.label}
        </Link>
      ))}
  </div>
);

export default InternalLinks;
