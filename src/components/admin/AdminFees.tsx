'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save, RefreshCw } from 'lucide-react';
import { ProgrammeBadge } from '@/components/ProgrammeBadge';
import { getProgrammeMeta, normalizeProgrammeCode, type ProgrammeCode } from '@/lib/programmes';
import type { AdminProgrammeFilter } from '@/pages/AdminDashboard';

interface Fee {
  id: string;
  programme_code?: string;
  name: string;
  amount: number;
  description: string;
}

const FEE_LABELS: Record<string, string> = {
  form_fee: 'Registration Form Fee',
  acceptance_fee: 'Acceptance Fee',
  tuition_fee: 'Tuition Fee (Standard)',
  hostel_fee: 'Hostel Fee (Standard)',
  exam_fee: 'Exam Fee',
};

interface Props {
  programmeFilter?: AdminProgrammeFilter;
}

const AdminFees = ({ programmeFilter = 'ALL' }: Props) => {
  const [activeProgramme, setActiveProgramme] = useState<ProgrammeCode>(
    programmeFilter === 'JUPEB' ? 'JUPEB' : 'IJMB'
  );
  const [fees, setFees] = useState<Fee[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (programmeFilter === 'IJMB' || programmeFilter === 'JUPEB') {
      setActiveProgramme(programmeFilter);
    }
  }, [programmeFilter]);

  const fetchFees = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('fees')
      .select('*')
      .order('name');

    if (error) {
      toast({ title: 'Error fetching fees', description: error.message, variant: 'destructive' });
    } else {
      setFees(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFees();
  }, []);

  const handleUpdate = async (id: string, newAmount: string) => {
    setSaving(id);
    const amount = parseFloat(newAmount);

    if (isNaN(amount) || amount < 0) {
      toast({ title: 'Invalid amount', description: 'Please enter a valid positive number.', variant: 'destructive' });
      setSaving(null);
      return;
    }

    const { error } = await supabase
      .from('fees')
      .update({ amount, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      toast({ title: 'Update failed', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: `${activeProgramme} fee updated successfully` });
      setFees(prev => prev.map(f => f.id === id ? { ...f, amount } : f));
    }
    setSaving(null);
  };

  if (loading) {
    return <div className="p-8 text-center"><Loader2 className="animate-spin mx-auto" /></div>;
  }

  const visibleFees = fees.filter(f => normalizeProgrammeCode(f.programme_code) === activeProgramme);
  const meta = getProgrammeMeta(activeProgramme);

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle>Fee Management</CardTitle>
            <ProgrammeBadge programme={activeProgramme} />
          </div>
          <CardDescription>
            Configure {meta.shortName} ({meta.fullName}) fees independently. Changes do not affect the other programme.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border bg-muted/40 p-1">
            {(['IJMB', 'JUPEB'] as ProgrammeCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setActiveProgramme(code)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                  activeProgramme === code
                    ? code === 'JUPEB'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-emerald-700 text-white'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {code} Fees
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={fetchFees}>
            <RefreshCw size={16} className="mr-2" /> Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {visibleFees.length === 0 ? (
          <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
            No {activeProgramme} fee records found yet. Run migration Part B to seed {activeProgramme} fees.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {visibleFees.map((fee) => {
              const inputId = `${activeProgramme}-${fee.name}`;
              return (
                <div key={fee.id} className="p-4 border rounded-lg bg-card text-card-foreground shadow-sm">
                  <div className="mb-4 flex items-start justify-between gap-2">
                    <div>
                      <Label htmlFor={inputId} className="text-base font-semibold">
                        {FEE_LABELS[fee.name] || fee.name}
                      </Label>
                      <p className="text-sm text-muted-foreground">{fee.description}</p>
                    </div>
                    <ProgrammeBadge programme={activeProgramme} />
                  </div>

                  <div className="flex gap-2 items-center">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-2.5 text-muted-foreground">₦</span>
                      <Input
                        key={fee.id}
                        id={inputId}
                        type="number"
                        defaultValue={fee.amount}
                        className="pl-8"
                        onBlur={(e) => {
                          if (parseFloat(e.target.value) !== Number(fee.amount)) {
                            handleUpdate(fee.id, e.target.value);
                          }
                        }}
                      />
                    </div>
                    <Button
                      size="icon"
                      disabled={saving === fee.id}
                      onClick={() => {
                        const input = document.getElementById(inputId) as HTMLInputElement | null;
                        if (input) handleUpdate(fee.id, input.value);
                      }}
                    >
                      {saving === fee.id ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AdminFees;
