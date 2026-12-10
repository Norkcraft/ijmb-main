'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Edit, Loader2, MapPin, Trash2 } from 'lucide-react';
import { STATES_OF_NIGERIA } from '@/types/application';
import { ProgrammeBadge } from '@/components/ProgrammeBadge';
import type { AdminProgrammeFilter } from '@/pages/AdminDashboard';

interface Props {
  programmeFilter?: AdminProgrammeFilter;
}

export default function AdminCentres({ programmeFilter = 'ALL' }: Props) {
  const { toast } = useToast();
  const [centres, setCentres] = useState<any[]>([]);
  const [cpFees, setCpFees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [state, setState] = useState('');
  const [phone, setPhone] = useState('');
  const [active, setActive] = useState(true);

  // Programme-specific settings
  const [ijmbActive, setIjmbActive] = useState(true);
  const [ijmbTuition, setIjmbTuition] = useState('350000');
  const [ijmbHostel, setIjmbHostel] = useState('150000');
  const [jupebActive, setJupebActive] = useState(true);
  const [jupebTuition, setJupebTuition] = useState('500000');
  const [jupebHostel, setJupebHostel] = useState('150000');

  const fetchCentres = async () => {
    setLoading(true);
    const [centreRes, cpRes] = await Promise.all([
      supabase.from('centres').select('*').order('state').order('name'),
      supabase.from('centre_programme_fees').select('*'),
    ]);
    setCentres(centreRes.data || []);
    setCpFees(cpRes.data || []);
    setLoading(false);
  };

  useEffect(() => { fetchCentres(); }, []);

  const getProgConfig = (centre: any, code: 'IJMB' | 'JUPEB') => {
    const row = cpFees.find(cp => cp.centre_id === centre.id && cp.programme_code === code);
    if (row) {
      return {
        active: row.active !== false && centre.active !== false,
        tuition: Number(row.tuition_fee || 0),
        hostel: Number(row.hostel_fee || 0),
      };
    }
    if (code === 'IJMB') {
      return {
        active: centre.active !== false,
        tuition: Number(centre.tuition_fee || 0),
        hostel: Number(centre.hostel_fee || 0),
      };
    }
    return { active: false, tuition: 0, hostel: 0 };
  };

  const openModal = (centre?: any) => {
    if (centre) {
      const ijmbCfg = getProgConfig(centre, 'IJMB');
      const jupebCfg = getProgConfig(centre, 'JUPEB');
      setEditing(centre);
      setName(centre.name);
      setLocation(centre.location || '');
      setState(centre.state);
      setPhone(centre.contact_phone || '');
      setActive(centre.active);
      setIjmbActive(ijmbCfg.active);
      setIjmbTuition(String(ijmbCfg.tuition));
      setIjmbHostel(String(ijmbCfg.hostel));
      setJupebActive(jupebCfg.active);
      setJupebTuition(String(jupebCfg.tuition));
      setJupebHostel(String(jupebCfg.hostel));
    } else {
      setEditing(null);
      setName('');
      setLocation('');
      setState('');
      setPhone('');
      setActive(true);
      setIjmbActive(programmeFilter !== 'JUPEB');
      setIjmbTuition('350000');
      setIjmbHostel('150000');
      setJupebActive(true);
      setJupebTuition('500000');
      setJupebHostel('150000');
    }
    setOpen(true);
  };

  const handleSave = async () => {
    if (!name || !state) {
      toast({ title: 'Validation Error', description: 'Name and State are required', variant: 'destructive' });
      return;
    }
    setSaving(true);
    const ijmbTuitionNum = parseFloat(ijmbTuition) || 0;
    const ijmbHostelNum = parseFloat(ijmbHostel) || 0;
    const jupebTuitionNum = parseFloat(jupebTuition) || 0;
    const jupebHostelNum = parseFloat(jupebHostel) || 0;

    const payload = {
      name,
      location,
      state,
      contact_phone: phone,
      tuition_fee: ijmbTuitionNum,
      hostel_fee: ijmbHostelNum,
      active,
      updated_at: new Date().toISOString(),
    };

    let centreId = editing?.id;
    let error;
    if (editing) {
      ({ error } = await supabase.from('centres').update(payload).eq('id', editing.id));
    } else {
      const res = await supabase.from('centres').insert(payload).select('id').single();
      error = res.error;
      centreId = res.data?.id;
    }

    if (!error && centreId) {
      const cpRows = [
        {
          centre_id: centreId,
          programme_code: 'IJMB',
          tuition_fee: ijmbTuitionNum,
          hostel_fee: ijmbHostelNum,
          active: ijmbActive,
          updated_at: new Date().toISOString(),
        },
        {
          centre_id: centreId,
          programme_code: 'JUPEB',
          tuition_fee: jupebTuitionNum,
          hostel_fee: jupebHostelNum,
          active: jupebActive,
          updated_at: new Date().toISOString(),
        },
      ];
      const { error: cpErr } = await supabase
        .from('centre_programme_fees')
        .upsert(cpRows, { onConflict: 'centre_id,programme_code' });
      if (cpErr && !String(cpErr.message || '').includes('does not exist')) {
        error = cpErr;
      }
    }

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: editing ? 'Centre Updated' : 'Centre Added' });
      setOpen(false);
      fetchCentres();
    }
    setSaving(false);
  };

  const handleDelete = async (centre: any) => {
    const { data: affected } = await supabase
      .from('applications')
      .select('id, user_id, programme_code, first_name, surname, preferred_centre_id, assigned_centre_id, profiles(email)')
      .or(`preferred_centre_id.eq.${centre.id},assigned_centre_id.eq.${centre.id}`);

    const count = affected?.length || 0;

    const confirmMsg = count > 0
      ? `Delete "${centre.name}"?\n\n${count} student(s) selected this centre. Their centre choice will be cleared and each will receive an email asking them to choose a new centre.\n\nThis cannot be undone.`
      : `Delete "${centre.name}"? This cannot be undone.`;

    if (!confirm(confirmMsg)) return;

    setDeletingId(centre.id);

    if (count > 0) {
      const ids = affected!.map((a: any) => a.id);
      await supabase
        .from('applications')
        .update({ preferred_centre_id: null })
        .in('id', ids)
        .eq('preferred_centre_id', centre.id);
      await supabase
        .from('applications')
        .update({ assigned_centre_id: null })
        .in('id', ids)
        .eq('assigned_centre_id', centre.id);

      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData?.session?.access_token;
      if (token) {
        for (const app of affected!) {
          const email = (app as any).profiles?.email;
          const fullName = `${app.first_name || ''} ${app.surname || ''}`.trim() || 'Student';
          if (!email) continue;
          fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
              type: 'centre_removed',
              data: { email, fullName, programme: app.programme_code || 'IJMB' },
            }),
          });
        }
      }
    }

    const { error } = await supabase.from('centres').delete().eq('id', centre.id);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({
        title: 'Centre deleted',
        description: count > 0 ? `${count} student(s) have been emailed to select a new centre.` : undefined,
      });
      fetchCentres();
    }
    setDeletingId(null);
  };

  const toggleStatus = async (centre: any) => {
    const { error } = await supabase.from('centres').update({ active: !centre.active }).eq('id', centre.id);
    if (!error) {
      toast({ title: `Centre ${!centre.active ? 'Activated' : 'Deactivated'}` });
      fetchCentres();
    }
  };

  if (loading) return <div className="p-4 text-center">Loading centres...</div>;

  const visibleCentres = centres.filter((c) => {
    if (programmeFilter === 'ALL') return true;
    const cfg = getProgConfig(c, programmeFilter);
    return cfg.active;
  });

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <CardTitle>Manage Study Centres</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">
            Showing {visibleCentres.length} of {centres.length} centres ({programmeFilter === 'ALL' ? 'All Programmes' : `${programmeFilter} Active`})
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => openModal()}><Plus size={16} className="mr-2" /> Add Centre</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90dvh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? 'Edit Centre' : 'Add New Centre'}</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Centre Name</Label>
                  <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Lagos Study Centre" />
                </div>
                <div className="space-y-1.5">
                  <Label>State</Label>
                  <select className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" value={state} onChange={e => setState(e.target.value)}>
                    <option value="">Select State</option>
                    {STATES_OF_NIGERIA.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Location / City</Label>
                  <Input value={location} onChange={e => setLocation(e.target.value)} placeholder="City or full address" />
                </div>
                <div className="space-y-1.5">
                  <Label>Contact Phone</Label>
                  <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="080..." />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" checked={active} onChange={e => setActive(e.target.checked)} id="active" />
                <Label htmlFor="active">Centre Active Globally</Label>
              </div>

              {/* IJMB Programme Configuration */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <ProgrammeBadge programme="IJMB" showFullName />
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input type="checkbox" checked={ijmbActive} onChange={e => setIjmbActive(e.target.checked)} />
                    Offers IJMB
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">IJMB Tuition Fee (₦)</Label>
                    <Input type="number" value={ijmbTuition} onChange={e => setIjmbTuition(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">IJMB Hostel Fee (₦)</Label>
                    <Input type="number" value={ijmbHostel} onChange={e => setIjmbHostel(e.target.value)} />
                  </div>
                </div>
              </div>

              {/* JUPEB Programme Configuration */}
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/40 p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <ProgrammeBadge programme="JUPEB" showFullName />
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input type="checkbox" checked={jupebActive} onChange={e => setJupebActive(e.target.checked)} />
                    Offers JUPEB
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">JUPEB Tuition Fee (₦)</Label>
                    <Input type="number" value={jupebTuition} onChange={e => setJupebTuition(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">JUPEB Hostel Fee (₦)</Label>
                    <Input type="number" value={jupebHostel} onChange={e => setJupebHostel(e.target.value)} />
                  </div>
                </div>
              </div>

              <Button onClick={handleSave} disabled={saving} className="w-full">
                {saving ? <Loader2 className="animate-spin" /> : 'Save Centre'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>State</TableHead>
                <TableHead>Programmes</TableHead>
                <TableHead>Tuition</TableHead>
                <TableHead className="hidden sm:table-cell">Hostel</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleCentres.map(c => {
                const ijmbCfg = getProgConfig(c, 'IJMB');
                const jupebCfg = getProgConfig(c, 'JUPEB');
                return (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">
                      {c.name}
                      <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin size={10} /> {c.location}</div>
                    </TableCell>
                    <TableCell>{c.state}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {ijmbCfg.active && <ProgrammeBadge programme="IJMB" />}
                        {jupebCfg.active && <ProgrammeBadge programme="JUPEB" />}
                        {!ijmbCfg.active && !jupebCfg.active && <span className="text-xs text-muted-foreground">None</span>}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs space-y-0.5">
                      {programmeFilter !== 'JUPEB' && ijmbCfg.active && (
                        <div>IJMB: <strong>₦{ijmbCfg.tuition.toLocaleString()}</strong></div>
                      )}
                      {programmeFilter !== 'IJMB' && jupebCfg.active && (
                        <div>JUPEB: <strong>₦{jupebCfg.tuition.toLocaleString()}</strong></div>
                      )}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-xs space-y-0.5">
                      {programmeFilter !== 'JUPEB' && ijmbCfg.active && (
                        <div>IJMB: ₦{ijmbCfg.hostel.toLocaleString()}</div>
                      )}
                      {programmeFilter !== 'IJMB' && jupebCfg.active && (
                        <div>JUPEB: ₦{jupebCfg.hostel.toLocaleString()}</div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" onClick={() => toggleStatus(c)} className={c.active ? 'text-green-600' : 'text-red-600'}>
                        {c.active ? 'Active' : 'Inactive'}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => openModal(c)}><Edit size={14} /></Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-destructive hover:bg-destructive/10 hover:border-destructive"
                          onClick={() => handleDelete(c)}
                          disabled={deletingId === c.id}
                        >
                          {deletingId === c.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
