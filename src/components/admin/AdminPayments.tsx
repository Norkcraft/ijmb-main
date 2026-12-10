'use client';

import { useState, useEffect } from 'react';
import ExportPaymentRecords from './ExportPaymentRecords';
import { supabase } from '@/lib/supabaseClient';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Search, ExternalLink, CheckCircle } from 'lucide-react';
import { ProgrammeBadge } from '@/components/ProgrammeBadge';
import { normalizeProgrammeCode, type ProgrammeCode } from '@/lib/programmes';
import type { AdminProgrammeFilter } from '@/pages/AdminDashboard';

const FEE_LABELS: Record<string, string> = {
  form_fee: 'Registration Fee',
  acceptance_fee: 'Acceptance Fee',
  tuition_fee: 'Tuition Fee',
  hostel_fee: 'Hostel Fee',
  exam_fee: 'Exam Fee',
};

const FEE_COLORS: Record<string, string> = {
  form_fee: 'bg-blue-100 text-blue-800',
  acceptance_fee: 'bg-purple-100 text-purple-800',
  tuition_fee: 'bg-green-100 text-green-800',
  hostel_fee: 'bg-orange-100 text-orange-800',
  exam_fee: 'bg-red-100 text-red-800',
};

interface Props {
  programmeFilter?: AdminProgrammeFilter;
}

export default function AdminPayments({ programmeFilter = 'ALL' }: Props) {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterProgramme, setFilterProgramme] = useState<AdminProgrammeFilter>(programmeFilter);
  const [confirming, setConfirming] = useState<string | null>(null);

  useEffect(() => {
    setFilterProgramme(programmeFilter);
  }, [programmeFilter]);

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('payments')
        .select(`
          *,
          profiles:user_id(full_name, phone),
          applications:application_id(programme_code)
        `)
        .order('created_at', { ascending: false });
      setPayments(data || []);
      setLoading(false);
    };
    fetchPayments();
  }, []);

  const confirmPayment = async (paymentId: string) => {
    setConfirming(paymentId);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) return;
      const res = await fetch('/api/admin/confirm-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ paymentId }),
      });
      if (res.ok) {
        setPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status: 'success' } : p));
      }
    } finally {
      setConfirming(null);
    }
  };

  const getReceiptUrl = (p: any) => {
    const path = p.metadata?.receipt_path;
    if (!path) return null;
    return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/student-documents/${path}`;
  };

  const getPayProg = (p: any): ProgrammeCode =>
    normalizeProgrammeCode(p.programme_code || p.applications?.programme_code || p.metadata?.programme_code);

  const scopedPayments = filterProgramme === 'ALL'
    ? payments
    : payments.filter(p => getPayProg(p) === filterProgramme);

  const filtered = scopedPayments.filter(p => {
    const feeType = p.metadata?.payment_type || p.fee_type || '';
    if (filterType && feeType !== filterType) return false;
    if (search) {
      const q = search.toLowerCase();
      const name = (p.profiles?.full_name || '').toLowerCase();
      const ref = (p.reference || '').toLowerCase();
      if (!name.includes(q) && !ref.includes(q)) return false;
    }
    return true;
  });

  // Totals by type (scoped to active programme filter)
  const totals = scopedPayments.reduce((acc: Record<string, number>, p) => {
    if (p.status !== 'success') return acc;
    const type = p.metadata?.payment_type || p.fee_type || 'other';
    acc[type] = (acc[type] || 0) + Number(p.amount);
    return acc;
  }, {});

  if (loading) return <div className="p-4 text-center"><Loader2 className="animate-spin inline mr-2" /> Loading payments...</div>;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(FEE_LABELS).map(([key, label]) => (
          <Card key={key}>
            <CardContent className="pt-4 pb-4">
              <p className="text-xs text-muted-foreground uppercase font-medium mb-1">{label}</p>
              <p className="text-xl font-bold">₦{(totals[key] || 0).toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {scopedPayments.filter(p => (p.metadata?.payment_type || p.fee_type) === key && p.status === 'success').length} payment(s)
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle>Recent Payments</CardTitle>
            <ExportPaymentRecords search={search} feeType={filterType} programmeFilter={filterProgramme} />
          </div>
          <CardDescription>
            {filterProgramme === 'ALL'
              ? 'All transactions across IJMB & JUPEB students.'
              : `Transactions for ${filterProgramme} students.`}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[180px]">
              <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
              <Input placeholder="Search name or reference..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={filterProgramme}
              onChange={e => setFilterProgramme(e.target.value as AdminProgrammeFilter)}
            >
              <option value="ALL">All Programmes</option>
              <option value="IJMB">IJMB</option>
              <option value="JUPEB">JUPEB</option>
            </select>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
            >
              <option value="">All Fee Types</option>
              {Object.entries(FEE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reference</TableHead>
                  <TableHead>Programme</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Fee Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden sm:table-cell">Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow><TableCell colSpan={8} className="text-center py-8 text-muted-foreground">No payments found.</TableCell></TableRow>
                ) : (
                  filtered.map(p => {
                    const feeType = p.metadata?.payment_type || p.fee_type || '';
                    const prog = getPayProg(p);
                    return (
                      <TableRow key={p.id}>
                        <TableCell className="font-mono text-xs">{p.reference}</TableCell>
                        <TableCell><ProgrammeBadge programme={prog} /></TableCell>
                        <TableCell>
                          <div className="font-medium">{p.profiles?.full_name || 'Unknown'}</div>
                          <div className="text-xs text-muted-foreground">{p.profiles?.phone}</div>
                        </TableCell>
                        <TableCell>
                          <Badge className={FEE_COLORS[feeType] || 'bg-gray-100 text-gray-700'}>
                            {FEE_LABELS[feeType] || feeType || 'Unknown'}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-semibold">₦{Number(p.amount).toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={p.status === 'success' ? 'default' : 'destructive'} className={p.status === 'success' ? 'bg-green-600' : ''}>
                            {p.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground hidden sm:table-cell">{new Date(p.created_at).toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getReceiptUrl(p) && (
                              <a
                                href={getReceiptUrl(p)!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline text-xs flex items-center gap-1"
                              >
                                <ExternalLink size={12} /> Receipt
                              </a>
                            )}
                            {p.status === 'pending' && p.metadata?.manual && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-xs h-7 border-green-500 text-green-700 hover:bg-green-50"
                                disabled={confirming === p.id}
                                onClick={() => confirmPayment(p.id)}
                              >
                                {confirming === p.id ? (
                                  <Loader2 size={12} className="animate-spin mr-1" />
                                ) : (
                                  <CheckCircle size={12} className="mr-1" />
                                )}
                                Confirm
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
