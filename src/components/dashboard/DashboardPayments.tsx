'use client';

import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import dynamic from 'next/dynamic';
import { getProgrammeMeta, normalizeProgrammeCode } from '@/lib/programmes';
import { resolveFeeAmount } from '@/lib/feeResolver';
const PaymentButton = dynamic(() => import('@/components/PaymentButton'), { ssr: false });
const BankTransferInfo = dynamic(() => import('@/components/BankTransferInfo'), { ssr: false });

const isManualMode = process.env.NEXT_PUBLIC_PAYMENT_MODE === 'manual';

interface DashboardPaymentsProps {
  user: any;
  application: any;
  onFeePaymentSuccess: (feeName: string, amount?: number, reference?: string) => Promise<void>;
}

export const DashboardPayments = ({
  user,
  application,
  onFeePaymentSuccess
}: DashboardPaymentsProps) => {
  const isAdmitted = application && ['admitted', 'fees_pending', 'active'].includes(application.status);
  const programmeCode = normalizeProgrammeCode(application?.programme_code);
  const programmeMeta = getProgrammeMeta(programmeCode);
  const { toast } = useToast();
  const [fees, setFees] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [hostelNeeded, setHostelNeeded] = useState(application?.hostel_needed || false);
  const [processing, setProcessing] = useState(false);
  // Optimistic paid state — updated immediately on payment success so the UI
  // shows "Paid" right away without waiting for the Paystack webhook to fire.
  const [optimisticPaid, setOptimisticPaid] = useState<Set<string>>(new Set());

  // Toggle Hostel
  const toggleHostel = async (val: boolean) => {
    setHostelNeeded(val);
    if (application?.id) {
        setProcessing(true);
        await supabase.from('applications').update({ hostel_needed: val }).eq('id', application.id);
        setProcessing(false);
    }
  };

  const fetchData = async () => {
    if (!user) return;
    setLoading(true);

    // Determine which centre to fetch fees from (assigned takes priority over preferred)
    const centreId = application?.assigned_centre_id || application?.preferred_centre_id;

    const [feesRes, payRes, cpFeeRes, legacyCentreRes] = await Promise.all([
      supabase.from('fees').select('*').eq('programme_code', programmeCode).order('name'),
      supabase.from('payments').select('*').eq('user_id', user.id).eq('application_id', application?.id).order('created_at', { ascending: false }),
      centreId
        ? supabase.from('centre_programme_fees').select('centre_id,programme_code,tuition_fee,hostel_fee,active').eq('centre_id', centreId).eq('programme_code', programmeCode).maybeSingle()
        : Promise.resolve({ data: null, error: null }),
      centreId && programmeCode === 'IJMB'
        ? supabase.from('centres').select('tuition_fee,hostel_fee').eq('id', centreId).maybeSingle()
        : Promise.resolve({ data: null, error: null }),
    ]);

    if (feesRes.error) toast({ title: 'Error', description: feesRes.error.message, variant: 'destructive' });
    if (payRes.error) toast({ title: 'Error', description: payRes.error.message, variant: 'destructive' });

    const rawFees = feesRes.data || [];
    const mergedFees = rawFees.map((fee: any) => {
      const resolved = resolveFeeAmount({
        programmeCode,
        feeType: fee.name,
        programmeFees: rawFees,
        centreProgrammeFee: cpFeeRes.data,
        legacyCentreFee: legacyCentreRes.data,
      });
      return { ...fee, amount: resolved ?? 0 };
    });

    setFees(mergedFees);
    setPayments(payRes.data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [user?.id, application?.id, application?.updated_at, programmeCode]);

  const paidFeeNames = useMemo(() => {
    const set = new Set<string>();
    for (const p of payments) {
      if (p.status !== 'success') continue;
      const rawType = p.metadata?.payment_type || p.metadata?.fee_type || p.fee_type || p.type;
      const t = ({ acceptance: 'acceptance_fee', tuition: 'tuition_fee', hostel: 'hostel_fee', exam: 'exam_fee' } as Record<string, string>)[rawType] || rawType;
      if (typeof t === 'string' && t) set.add(t);
    }
    return set;
  }, [payments]);

  const feeLabel = (name: string) => {
    const labels: Record<string, string> = {
      form_fee: 'Registration Form Fee',
      acceptance_fee: 'Acceptance Fee',
      tuition_fee: 'Tuition Fee',
      hostel_fee: 'Hostel Fee',
      exam_fee: 'Exam Fee',
    };
    return labels[name] || name;
  };

  const requiresAdmission = (name: string) => ['acceptance_fee', 'tuition_fee', 'hostel_fee', 'exam_fee'].includes(name);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{programmeMeta.shortName} Payment History</CardTitle>
          <CardDescription>Manage your {programmeMeta.shortName} application and programme fees.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {loading ? (
            <div className="p-6 text-center text-muted-foreground">Loading payments...</div>
          ) : (
            <>
              {isAdmitted && (
                <div className="flex items-center space-x-2 mb-6 p-4 bg-muted/20 rounded-lg border">
                  <Switch
                    id="hostel-mode"
                    checked={hostelNeeded}
                    onCheckedChange={toggleHostel}
                    disabled={processing || !!application?.hostel_fee_paid}
                  />
                  <div>
                    <Label htmlFor="hostel-mode" className="font-medium">I require Hostel Accommodation (Optional)</Label>
                    {application?.hostel_fee_paid && (
                      <p className="text-xs text-muted-foreground mt-0.5">Hostel fee has been paid — this cannot be changed.</p>
                    )}
                  </div>
                </div>
              )}

              <div className="grid gap-4">
                {fees.map((fee) => {
                  const name = fee.name;
                  if (name === 'hostel_fee' && !hostelNeeded) return null;

                  const amount = Number(fee.amount) || 0;

                  // Determine status
                  let paid = false;
                  let isPartPaid = false;
                  let amountPaid = 0;

                  if (name === 'form_fee') {
                    paid = !!application?.form_fee_paid || optimisticPaid.has('form_fee');
                  } else if (name === 'tuition_fee') {
                    paid = application?.tuition_payment_status === 'fully_paid';
                    isPartPaid = !paid && (application?.tuition_payment_status === 'part_paid');
                    amountPaid = Number(application?.tuition_amount_paid) || 0;
                  } else if (name === 'hostel_fee') {
                    paid = !!application?.hostel_fee_paid || optimisticPaid.has('hostel_fee') || paidFeeNames.has('hostel_fee');
                  } else if (name === 'exam_fee') {
                    paid = !!application?.exam_fee_paid || optimisticPaid.has('exam_fee') || paidFeeNames.has('exam_fee');
                  } else {
                    paid = paidFeeNames.has(name) || optimisticPaid.has(name);
                  }

                  // Force form_fee to always be visible and actionable if not paid
                  // For other fees, require admission
                  const isFormFee = name === 'form_fee';
                  const blocked = !isFormFee && requiresAdmission(name) && !isAdmitted;
                  const notConfigured = amount <= 0;

                  // Installment logic
                  const showInstallment = name === 'tuition_fee' && application?.installments_allowed && !paid;
                  const balance = amount - amountPaid;

                  // If this is the form fee payment stage (application not admitted yet), hide other fees to avoid confusion
                  // unless they are already paid
                  if (!isAdmitted && !isFormFee && !paid) {
                    return null;
                  }

                  return (
                    <div
                      key={fee.id}
                      className={[
                        'rounded-xl overflow-hidden border',
                        paid
                          ? 'border-green-200 bg-green-50'
                          : blocked
                          ? 'border-border bg-muted/30 opacity-60'
                          : 'border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50',
                      ].join(' ')}
                    >
                      <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-semibold text-lg">{feeLabel(name)}</h3>
                            {paid ? (
                              <Badge className="bg-green-600 text-white">
                                <CheckCircle size={12} className="mr-1" /> Paid
                              </Badge>
                            ) : isPartPaid ? (
                              <Badge className="bg-blue-600 text-white">
                                <Clock size={12} className="mr-1" /> Part Paid
                              </Badge>
                            ) : (
                              <Badge className="bg-amber-500 text-white">
                                <Clock size={12} className="mr-1" /> Pending
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{fee.description || '—'}</p>

                          <div className={`text-2xl font-bold ${paid ? 'text-green-700' : 'text-foreground'}`}>
                            {notConfigured ? '₦—' : `₦${amount.toLocaleString()}`}
                          </div>

                          {isPartPaid && (
                            <div className="text-sm mt-1">
                              <span className="text-green-600 font-medium">Paid: ₦{amountPaid.toLocaleString()}</span>
                              <span className="mx-2">|</span>
                              <span className="text-destructive font-medium">Balance: ₦{balance.toLocaleString()}</span>
                            </div>
                          )}

                          {blocked && (
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                              <AlertCircle size={12} /> Available after admission is approved.
                            </p>
                          )}
                        </div>

                        <div className="shrink-0 w-full md:w-56">
                          {paid ? (
                            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-green-700 bg-green-100 border border-green-300 px-4 py-3 rounded-lg w-full">
                              <CheckCircle size={18} /> Payment Confirmed
                            </div>
                          ) : (
                            <div className="flex flex-col gap-2 w-full">
                              {user && (
                                isManualMode ? (
                                    <BankTransferInfo
                                      amount={isPartPaid ? balance : amount}
                                      paymentType={name}
                                      programmeCode={programmeCode}
                                      applicationId={application?.id}
                                      userId={user.id}
                                      disabled={blocked || notConfigured}
                                      onSuccess={async () => {
                                        setOptimisticPaid(prev => new Set([...prev, name]));
                                        await onFeePaymentSuccess(name, isPartPaid ? balance : amount);
                                        await fetchData();
                                      }}
                                    />
                                  ) : (
                                    <>
                                      <PaymentButton
                                        email={user.email || ''}
                                        amount={isPartPaid ? balance : amount}
                                        userId={user.id}
                                        applicationId={application?.id}
                                        paymentType={name}
                                        programmeCode={programmeCode}
                                        label={isPartPaid ? `Pay Balance (₦${balance.toLocaleString()})` : `Pay ₦${amount.toLocaleString()} Now`}
                                        disabled={blocked || notConfigured}
                                        onSuccess={async ({ reference, paymentType, amount }) => {
                                          setOptimisticPaid(prev => new Set([...prev, paymentType]));
                                          await onFeePaymentSuccess(paymentType, amount, reference);
                                          await fetchData();
                                        }}
                                      />

                                      {showInstallment && !isPartPaid && (
                                        <PaymentButton
                                          email={user.email || ''}
                                          amount={amount / 2}
                                          userId={user.id}
                                          applicationId={application?.id}
                                          paymentType={name}
                                          programmeCode={programmeCode}
                                          label={`Pay Installment (₦${(amount / 2).toLocaleString()})`}
                                          disabled={blocked || notConfigured}
                                          variant="outline"
                                          onSuccess={async ({ reference, paymentType }) => {
                                            await onFeePaymentSuccess(paymentType, amount / 2, reference);
                                            await fetchData();
                                          }}
                                        />
                                      )}
                                  </>
                                )
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold mb-3">Transactions</h3>
                {payments.length === 0 ? (
                  <div className="text-sm text-muted-foreground">No payments recorded yet.</div>
                ) : (
                  <div className="space-y-2">
                    {payments.slice(0, 10).map((p) => (
                      <div key={p.id} className="flex items-center justify-between border rounded-lg p-3 text-sm">
                        <div className="space-y-0.5">
                          <div className="font-medium">{feeLabel(p.metadata?.payment_type || 'payment')}</div>
                          <div className="text-xs text-muted-foreground">{p.reference}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">₦{Number(p.amount).toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

        </CardContent>
      </Card>
    </div>
  );
};
