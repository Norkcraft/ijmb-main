'use client';

import { useState, useEffect } from 'react';
import { usePaystackPayment } from 'react-paystack';
import { CreditCard, Lock, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabaseClient';
import { normalizeProgrammeCode, type ProgrammeCode } from '@/lib/programmes';

interface PaymentButtonProps {
  email: string;
  amount: number;
  onSuccess: (args: { reference: string; paymentType: string; amount: number }) => void | Promise<void>;
  userId: string;
  applicationId?: string;
  paymentType: string;
  programmeCode?: ProgrammeCode | string;
  disabled?: boolean;
  label?: string;
  variant?: 'default' | 'outline';
}

const PaymentButton = ({ email, amount, onSuccess, userId, applicationId, paymentType, programmeCode, disabled, label, variant = 'default' }: PaymentButtonProps) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const resolvedProgramme = normalizeProgrammeCode(programmeCode);

  const pendingKey = `paystack-pending:${userId}:${applicationId}:${resolvedProgramme}:${paymentType}`;
  const [pendingReference, setPendingReference] = useState<string | null>(null);
  useEffect(() => { setPendingReference(localStorage.getItem(pendingKey)); }, [pendingKey]);

  const verifyReference = async (reference: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) throw new Error('Please sign in again to check this payment.');
    const response = await fetch('/api/paystack-verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ reference, applicationId, paymentType, programmeCode: resolvedProgramme }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Verification is pending');
    localStorage.removeItem(pendingKey);
    setPendingReference(null);
    await onSuccess({ reference: result.reference, paymentType: result.paymentType, amount: result.amount });
  };

  const isTestMode = process.env.NEXT_PUBLIC_PAYMENT_MODE === 'test';
  const publicKey = isTestMode
    ? (process.env.NEXT_PUBLIC_PAYSTACK_TEST_PUBLIC_KEY || '')
    : (process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || '');

  const config = {
    email,
    amount: amount * 100, // Paystack expects kobo
    publicKey,
    metadata: {
      user_id: userId,
      application_id: applicationId,
      payment_type: paymentType,
      programme_code: resolvedProgramme,
      custom_fields: [
        { display_name: 'Payment Type', variable_name: 'payment_type', value: paymentType },
        { display_name: 'Programme', variable_name: 'programme_code', value: resolvedProgramme },
        { display_name: 'Application ID', variable_name: 'application_id', value: applicationId ?? '' },
      ],
    },
  };

  const initializePayment = usePaystackPayment(config);

  const handlePayment = async () => {
    if (disabled || loading || !applicationId) return;
    if (pendingReference) {
      setLoading(true);
      try { await verifyReference(pendingReference); }
      catch (error: any) { toast({ title: 'Payment confirmation pending', description: `${error.message}. Do not pay again. Reference: ${pendingReference}`, variant: 'destructive' }); }
      finally { setLoading(false); }
      return;
    }
    // Check the database immediately before opening checkout.
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('Please sign in again');
      const check = await fetch('/api/paystack-reconcile', { method: 'POST', headers: { Authorization: `Bearer ${session.access_token}` } });
      const result = await check.json();
      if (!check.ok || result.failed || result.hasMore) throw new Error('Payment checks are incomplete');
    } catch {
      setLoading(false);
      toast({ title: 'Unable to confirm previous payments', description: 'Please retry the status check. If already charged, do not pay again.', variant: 'destructive' });
      return;
    }
    const { data: app, error } = await supabase.from('applications').select('form_fee_paid,hostel_fee_paid,exam_fee_paid,tuition_payment_status').eq('id', applicationId).single();
    if (error) { setLoading(false); toast({ title: 'Unable to check payment status', description: 'Please retry. If already charged, do not pay again.', variant: 'destructive' }); return; }
    const alreadyPaid = (paymentType === 'form_fee' && app.form_fee_paid) || (paymentType === 'hostel_fee' && app.hostel_fee_paid) || (paymentType === 'exam_fee' && app.exam_fee_paid) || (paymentType === 'tuition_fee' && app.tuition_payment_status === 'fully_paid');
    if (alreadyPaid) { setLoading(false); toast({ title: 'This fee is already paid', description: 'Refresh your dashboard to continue.' }); return; }
    const { data: receipts, error: receiptsError } = await supabase.from('payments').select('reference,metadata,type,fee_type')
      .eq('application_id', applicationId).eq('user_id', userId).eq('status', 'success');
    if (receiptsError) { setLoading(false); return; }
    const prior = receipts?.find(p => (p.metadata?.payment_type || p.fee_type || p.type) === paymentType);
    if (prior && paymentType !== 'tuition_fee') {
      setLoading(false);
      toast({ title: 'This fee is already paid', description: 'Refresh your dashboard to continue.' });
      return;
    }
    initializePayment({
      onSuccess: async (result: any) => {
        try {
          if (!result?.reference) throw new Error('Missing transaction reference');
          localStorage.setItem(pendingKey, result.reference);
          setPendingReference(result.reference);
          await verifyReference(result.reference);
        } catch (error: any) {
          console.error('[payment-confirmation]', error.message);
          toast({ title: 'Payment confirmation pending', description: `Do not pay again. Use Check payment status to retry. Reference: ${result?.reference || 'Contact support'}`, variant: 'destructive' });
        } finally { setLoading(false); }
      },
      onClose: () => { setLoading(false); toast({ title: 'Payment window closed', description: 'If you completed payment, your dashboard will update after confirmation.' }); },
    });
  };

  if (!publicKey) {
    return (
      <div className="text-red-600 text-sm p-3 border border-red-300 rounded-lg bg-red-50">
        Paystack key not configured — contact support.
      </div>
    );
  }

  if (isTestMode && !process.env.NEXT_PUBLIC_PAYSTACK_TEST_PUBLIC_KEY) {
    return (
      <div className="text-amber-700 text-sm p-3 border border-amber-300 rounded-lg bg-amber-50">
        Test mode is on but no test key is set. Add <code>NEXT_PUBLIC_PAYSTACK_TEST_PUBLIC_KEY</code> to your environment.
      </div>
    );
  }

  const isOutline = variant === 'outline';

  return (
    <button
      type="button"
      onClick={handlePayment}
      disabled={disabled || loading}
      className={[
        'relative w-full flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold text-base transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2',
        isOutline
          ? 'border-2 border-green-600 text-green-700 bg-white hover:bg-green-50 focus:ring-green-500'
          : 'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white shadow-md hover:shadow-lg focus:ring-green-500',
        (disabled || loading) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
      ].join(' ')}
    >
      {loading ? (
        <Loader2 size={18} className="animate-spin" />
      ) : (
        <CreditCard size={18} />
      )}
      <span>{loading ? 'Processing...' : (pendingReference ? 'Check payment status' : label ?? `Pay ₦${amount.toLocaleString()} Now`)}</span>
      {!loading && isTestMode && <span className="ml-auto text-xs font-bold bg-yellow-400 text-yellow-900 px-1.5 py-0.5 rounded">TEST</span>}
      {!loading && !isOutline && !isTestMode && <Lock size={14} className="ml-auto opacity-70" />}
    </button>
  );
};

export default PaymentButton;
