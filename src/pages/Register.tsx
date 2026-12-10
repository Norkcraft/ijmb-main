'use client';

import { useState, useEffect } from 'react';
import Link from "next/link";
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import SEOHead from '@/components/SEOHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Loader2 } from 'lucide-react';
import { ProgrammeSelector, type ProgrammeAvailability } from '@/components/ProgrammeSelector';
import { DEFAULT_PROGRAMME, getProgrammeMeta, parseProgrammeParam, type ProgrammeCode } from '@/lib/programmes';

const Register = () => {
  const searchParams = useSearchParams();
  const initialProg = parseProgrammeParam(searchParams?.get('programme')) ?? DEFAULT_PROGRAMME;

  const [programme, setProgramme] = useState<ProgrammeCode>(initialProg);
  const [availability, setAvailability] = useState<Partial<Record<ProgrammeCode, ProgrammeAvailability>>>({});
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+234');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { user, profile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const paramProg = parseProgrammeParam(searchParams?.get('programme'));
    if (paramProg) setProgramme(paramProg);
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      supabase.from('programmes').select('code, active'),
      supabase.from('fees').select('programme_code, name, amount').eq('name', 'form_fee'),
    ]).then(([progRes, feeRes]) => {
      if (cancelled) return;
      const map: Partial<Record<ProgrammeCode, ProgrammeAvailability>> = {};
      const feeRows = feeRes.data || [];
      const progRows = progRes.data || [];

      (['IJMB', 'JUPEB'] as ProgrammeCode[]).forEach((code) => {
        const progRow = progRows.find((p: any) => p.code === code);
        const feeRow = feeRows.find((f: any) => (f.programme_code || 'IJMB') === code);
        const formFee = feeRow?.amount ? Number(feeRow.amount) : null;
        // Before migration Part B activates JUPEB, keep IJMB active as fallback if programmes table is missing
        const active = progRow ? Boolean(progRow.active) : code === 'IJMB';
        map[code] = { code, active, formFee };
      });
      setAvailability(map);

      // If requested query param programme is currently inactive, fall back to first active programme
      const selectedInfo = map[initialProg];
      if (selectedInfo && !selectedInfo.active && map.IJMB?.active) {
        setProgramme('IJMB');
      }
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [initialProg]);

  if (user) {
    const isAdmin = profile?.role && ['super_admin', 'admin', 'coordinator'].includes(profile.role);
    router.replace(isAdmin ? '/portal-admin' : '/dashboard');
    return null;
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const selectedMeta = getProgrammeMeta(programme);
    const digitsOnly = phone.replace(/\D/g, '').replace(/^0+/, '');

    // Validate phone length per country code
    const expectedLengths: Record<string, number> = { '+234': 10, '+233': 9, '+44': 10, '+1': 10 };
    const expected = expectedLengths[countryCode] ?? 10;
    if (digitsOnly.length !== expected) {
      toast({
        title: 'Invalid phone number',
        description: `Please enter a valid ${expected}-digit phone number for ${countryCode}.`,
        variant: 'destructive',
      });
      setLoading(false);
      return;
    }

    const fullPhone = `${countryCode}${digitsOnly}`;

    // ── 1. Check phone uniqueness ─────────────────────────────────────────
    const { data: existingPhone } = await supabase
      .from('profiles')
      .select('id')
      .eq('phone', fullPhone)
      .maybeSingle();

    if (existingPhone) {
      toast({
        title: 'Phone number already registered',
        description: 'An account with this phone number already exists. Please log in or use a different number.',
        variant: 'destructive',
      });
      setLoading(false);
      return;
    }

    // ── 2. Sign up with Supabase Auth (handles email uniqueness) ──────────
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: { full_name: fullName, phone: fullPhone, programme_code: programme },
      },
    });

    if (error) {
      const msg =
        error.message?.toLowerCase().includes('already registered') ||
        error.message?.toLowerCase().includes('already been registered')
          ? 'An account with this email already exists. Please log in instead.'
          : error.message;
      toast({ title: 'Registration failed', description: msg, variant: 'destructive' });
      setLoading(false);
      return;
    }

    // ── 3. Supabase silent duplicate — returns user with no identities ────
    if (data.user && (!data.user.identities || data.user.identities.length === 0)) {
      toast({
        title: 'Email already registered',
        description: 'An account with this email already exists. Please log in instead.',
        variant: 'destructive',
      });
      setLoading(false);
      return;
    }

    // ── 4. Create profile ─────────────────────────────────────────────────
    if (data.user) {
      await supabase.from('profiles').upsert({
        id: data.user.id,
        full_name: fullName,
        phone: fullPhone,
        email,
      });

      // ── 5. Pre-create application with chosen programme ──
      const appPayload: Record<string, any> = {
        user_id: data.user.id,
        status: 'draft',
        programme_code: programme,
      };
      const { error: appInsertErr } = await supabase.from('applications').insert(appPayload);
      if (appInsertErr && appInsertErr.message?.includes('programme_code')) {
        // Fallback if Part A migration hasn't run yet (preserves IJMB)
        await supabase.from('applications').insert({
          user_id: data.user.id,
          status: 'draft',
        });
      }

      const emailHeaders = {
        'Content-Type': 'application/json',
        'x-internal-secret': process.env.NEXT_PUBLIC_INTERNAL_API_SECRET || '',
      };

      // Send welcome email (fire-and-forget)
      fetch('/api/send-email', {
        method: 'POST',
        headers: emailHeaders,
        body: JSON.stringify({
          type: 'welcome',
          data: { fullName, email, programme: selectedMeta.code },
        }),
      }).catch(() => {});

      // Notify admin of new registration (fire-and-forget)
      fetch('/api/send-email', {
        method: 'POST',
        headers: emailHeaders,
        body: JSON.stringify({
          type: 'admin_new_registration',
          data: { fullName, email, phone: fullPhone, programme: selectedMeta.code },
        }),
      }).catch(() => {});
    }

    router.replace('/dashboard');
    setLoading(false);
  };

  return (
    <>
      <SEOHead title="Register for IJMB or JUPEB – Create Account" description="Create your student account and select IJMB or JUPEB to begin your 200-level Direct Entry admission process." canonical="https://www.ijmb.info/register" />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Register' }]} />
      <section className="section-padding min-h-[60vh] flex items-center justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="text-primary" size={28} />
            </div>
            <CardTitle className="font-heading">Create Your Account</CardTitle>
            <CardDescription>Choose your programme and register to start your Direct Entry journey</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label>Select Academic Programme</Label>
                <ProgrammeSelector
                  value={programme}
                  onChange={setProgramme}
                  availability={availability}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="John Doe" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex gap-2">
                  <select
                    className="flex h-10 w-24 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  >
                    <option value="+234">🇳🇬 +234</option>
                    <option value="+233">🇬🇭 +233</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+1">🇺🇸 +1</option>
                  </select>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="8012345678"
                    className="flex-1"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" minLength={6} required />
              </div>
              <Button type="submit" className="w-full cta-gradient" disabled={loading}>
                {loading ? <><Loader2 className="animate-spin mr-2" size={16} /> Creating Account...</> : `Continue with ${programme}`}
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Already have an account? <Link href="/login" className="text-primary hover:underline">Login</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </section>
    </>
  );
};

export default Register;
