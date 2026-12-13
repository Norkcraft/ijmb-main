'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Bell,
  LogOut,
  LayoutDashboard,
  User,
  ChevronDown,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import Image from "next/image";
import ijmbLogo from "@/assets/ijmb-logo.jpeg";
import jupebLogo from "@/assets/jupeb-logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const programmeLinks = [
  { label: "IJMB Registration", href: "/ijmb-registration" },
  { label: "JUPEB Registration", href: "/jupeb-registration" },
  { label: "IJMB vs JUPEB", href: "/ijmb-vs-jupeb" },
  { label: "IJMB Requirements", href: "/ijmb-admission-requirements" },
  { label: "JUPEB Requirements", href: "/jupeb-admission-requirements" },
  { label: "Universities Accepting IJMB", href: "/universities-accepting-ijmb" },
  { label: "Universities Accepting JUPEB", href: "/universities-accepting-jupeb" },
];

const centresAndFeesLinks = [
  { label: "JUPEB Centres (All 36 States)", href: "/jupeb-centres-in-nigeria" },
  { label: "IJMB Study Centres", href: "/ijmb-centres-in-nigeria" },
  { label: "IJMB Registration Fee", href: "/ijmb-fees" },
  { label: "JUPEB Registration Fee", href: "/jupeb-fees" },
];

const resourceLinks = [
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
];

const mobileProgrammeLinks = [
  { label: "IJMB Registration", href: "/ijmb-registration" },
  { label: "JUPEB Registration", href: "/jupeb-registration" },
  { label: "IJMB vs JUPEB", href: "/ijmb-vs-jupeb" },
  { label: "IJMB Universities", href: "/universities-accepting-ijmb" },
  { label: "JUPEB Universities", href: "/universities-accepting-jupeb" },
];

const mobileCentresAndFeesLinks = [
  { label: "JUPEB Centres (36 States)", href: "/jupeb-centres-in-nigeria" },
  { label: "IJMB Centres", href: "/ijmb-centres-in-nigeria" },
  { label: "IJMB Fees", href: "/ijmb-fees" },
  { label: "JUPEB Fees", href: "/jupeb-fees" },
];

const mobileResourceLinks = [
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const getInitials = (name: string | null | undefined, email: string | null | undefined) => {
  if (name) {
    const parts = name.trim().split(' ');
    return parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
  }
  if (email) return email.slice(0, 2).toUpperCase();
  return 'U';
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const pathname = usePathname() ?? "";
  const router = useRouter();
  const { user, profile, signOut } = useAuth();
  const isAdmin = profile?.role === 'super_admin' || profile?.role === 'coordinator';

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    router.push('/');
  };

  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'User';
  const initials = getInitials(profile?.full_name, user?.email);
  const dashboardHref = isAdmin ? '/portal-admin' : '/dashboard';

  const isProgrammeActive = programmeLinks.some(
    (link) => pathname === link.href || pathname.startsWith(`${link.href}/`)
  );
  const isCentresFeesActive =
    centresAndFeesLinks.some((link) => pathname === link.href) ||
    pathname.startsWith('/ijmb-in-') ||
    pathname.startsWith('/jupeb-in-') ||
    pathname.startsWith('/ijmb-centre-');

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 rounded-full px-3 xl:px-3.5 py-2 text-[13px] xl:text-sm font-semibold transition-colors ${
      active
        ? "bg-primary text-primary-foreground shadow-sm"
        : "text-muted-foreground hover:bg-secondary hover:text-primary"
    }`;

  return (
    <nav className="nav-glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[4.5rem] lg:h-20 items-center justify-between gap-2 sm:gap-3 xl:gap-4">

          {/* Logos & Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0"
            aria-label="IJMB & JUPEB Direct Entry Home"
          >
            <div className="flex items-center gap-1 sm:gap-1.5 rounded-xl bg-white p-1 ring-1 ring-border/80 shadow-sm shrink-0">
              <Image
                src={ijmbLogo}
                alt="IJMB Logo"
                width={40}
                height={40}
                className="h-7 w-7 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-lg object-cover ring-1 ring-primary/15"
              />
              <Image
                src={jupebLogo}
                alt="JUPEB Logo"
                width={40}
                height={40}
                className="h-7 w-7 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-lg object-cover ring-1 ring-indigo-200"
              />
            </div>
            <div className="min-w-0">
              <span className="font-heading font-extrabold text-sm sm:text-base lg:text-lg text-primary leading-none block tracking-tight truncate">
                IJMB &amp; JUPEB
              </span>
              <span className="hidden sm:block text-[11px] text-muted-foreground font-medium tracking-wide leading-none mt-0.5">
                Direct Entry Portal
              </span>
            </div>
          </Link>

          {/* Desktop nav — concise grouped items so lg (1024px) never overflows */}
          {!user && (
            <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
              <Link href="/" className={navLinkClass(pathname === "/")}>
                Home
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className={`${navLinkClass(isProgrammeActive)} inline-flex items-center gap-1 focus:outline-none`}
                  >
                    <span>Programmes</span>
                    <ChevronDown size={14} className="opacity-75" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-60">
                  {programmeLinks.map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={`cursor-pointer w-full ${pathname === item.href ? "font-semibold text-primary" : ""}`}
                      >
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className={`${navLinkClass(isCentresFeesActive)} inline-flex items-center gap-1 focus:outline-none`}
                  >
                    <span>Centres &amp; Fees</span>
                    <ChevronDown size={14} className="opacity-75" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-60">
                  {centresAndFeesLinks.map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={`cursor-pointer w-full ${pathname === item.href ? "font-semibold text-primary" : ""}`}
                      >
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {resourceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={navLinkClass(
                    pathname === link.href || pathname.startsWith(`${link.href}/`)
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {/* When logged in, show role label in center */}
          {user && (
            <div className="hidden lg:flex items-center gap-2">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                isAdmin
                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                  : 'bg-primary/10 text-primary border border-primary/20'
              }`}>
                {isAdmin ? '⚙ Admin Portal' : '🎓 Student Portal'}
              </span>
            </div>
          )}

          {/* Desktop right side */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {user ? (
              <>
                <button
                  type="button"
                  className="relative p-2 text-muted-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors"
                  aria-label="Notifications"
                >
                  <Bell size={18} />
                </button>

                <Link
                  href={dashboardHref}
                  className="whitespace-nowrap px-3.5 py-2 text-sm font-medium text-primary hover:bg-secondary rounded-md transition-colors flex items-center gap-1.5"
                >
                  {isAdmin ? <ShieldCheck size={15} /> : <LayoutDashboard size={15} />}
                  {isAdmin ? 'Admin Panel' : 'Dashboard'}
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-border hover:border-primary/40 hover:bg-secondary transition-all focus:outline-none"
                    >
                      <Avatar className="h-7 w-7">
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium text-foreground max-w-[100px] truncate">
                        {displayName.split(' ')[0]}
                      </span>
                      <ChevronDown size={13} className="text-muted-foreground" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52">
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-0.5">
                        <p className="text-sm font-semibold text-foreground truncate">{displayName}</p>
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href={dashboardHref} className="cursor-pointer">
                        {isAdmin ? <ShieldCheck size={15} className="mr-2" /> : <LayoutDashboard size={15} className="mr-2" />}
                        {isAdmin ? 'Admin Panel' : 'My Dashboard'}
                      </Link>
                    </DropdownMenuItem>
                    {!isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard?tab=profile" className="cursor-pointer">
                          <User size={15} className="mr-2" /> My Profile
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="text-destructive focus:text-destructive cursor-pointer"
                    >
                      {signingOut
                        ? <><Loader2 size={15} className="mr-2 animate-spin" /> Signing Out...</>
                        : <><LogOut size={15} className="mr-2" /> Sign Out</>}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="shrink-0 whitespace-nowrap px-3.5 py-2 text-sm font-medium rounded-md text-primary hover:bg-secondary transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="shrink-0 whitespace-nowrap rounded-full px-4 xl:px-5 py-2.5 text-sm font-extrabold cta-gradient text-accent-foreground transition-all"
                >
                  Register Now →
                </Link>
              </>
            )}
          </div>

          {/* Mobile & tablet quick action + toggle */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            {user ? (
              <Link
                href={dashboardHref}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-3 py-1.5 text-xs font-semibold text-primary whitespace-nowrap"
              >
                {isAdmin ? <ShieldCheck size={14} /> : <LayoutDashboard size={14} />}
                {isAdmin ? 'Admin' : 'Dashboard'}
              </Link>
            ) : (
              <Link
                href="/register"
                className="cta-gradient rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold text-accent-foreground whitespace-nowrap shadow-sm"
              >
                Apply
              </Link>
            )}
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="p-2 text-foreground rounded-md hover:bg-secondary transition-colors"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Click-away backdrop for mobile drawer */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-x-0 top-16 sm:top-[4.5rem] bottom-0 bg-black/25 backdrop-blur-[1px] lg:hidden z-40"
        />
      )}

      {/* Mobile & tablet menu */}
      {open && (
        <div
          id="mobile-nav-menu"
          className="relative z-50 lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl shadow-xl animate-slide-up max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain"
        >
          <div className="px-4 py-4 space-y-4">

            {/* If logged in, show user info at top of mobile menu */}
            {user && (
              <div className="flex items-center gap-3 px-3 py-3 bg-secondary/50 rounded-lg">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary text-primary-foreground text-sm font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{displayName}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
              </div>
            )}

            {/* Public nav links — organized into scannable sections */}
            {!user && (
              <div className="space-y-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                    pathname === "/"
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-secondary"
                  }`}
                >
                  Home
                </Link>

                <div>
                  <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Programmes
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {mobileProgrammeLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`block px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                          pathname === link.href
                            ? "text-primary bg-primary/10 font-semibold"
                            : "text-muted-foreground hover:text-primary hover:bg-secondary"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Centres &amp; Fees
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {mobileCentresAndFeesLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`block px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                          pathname === link.href
                            ? "text-primary bg-primary/10 font-semibold"
                            : "text-muted-foreground hover:text-primary hover:bg-secondary"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Resources
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {mobileResourceLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`block px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                          pathname === link.href
                            ? "text-primary bg-primary/10 font-semibold"
                            : "text-muted-foreground hover:text-primary hover:bg-secondary"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {user ? (
              <div className="space-y-1 pt-1">
                <Link
                  href={dashboardHref}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-md text-foreground hover:bg-secondary transition-colors"
                >
                  {isAdmin ? <ShieldCheck size={16} /> : <LayoutDashboard size={16} />}
                  {isAdmin ? 'Admin Panel' : 'My Dashboard'}
                </Link>
                {!isAdmin && (
                  <Link
                    href="/dashboard?tab=profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-md text-foreground hover:bg-secondary transition-colors"
                  >
                    <User size={16} /> My Profile
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => { setOpen(false); handleSignOut(); }}
                  disabled={signingOut}
                  className="flex items-center gap-2 w-full px-3 py-2.5 text-sm font-medium rounded-md text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-60"
                >
                  {signingOut
                    ? <><Loader2 size={16} className="animate-spin" /> Signing Out...</>
                    : <><LogOut size={16} /> Sign Out</>}
                </button>
              </div>
            ) : (
              <div className="pt-3 border-t border-border/60 grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-lg border border-border text-primary hover:bg-secondary transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center px-4 py-2.5 text-sm font-bold rounded-lg cta-gradient text-accent-foreground"
                >
                  Register Now →
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
