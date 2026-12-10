import { supabaseServer } from '@/lib/supabaseServer';
import { normalizePaymentType, processVerifiedPayment, verifyPaystackTransaction } from '@/lib/paymentProcessing';

// Listing discovers transactions even if the browser never received a callback.
export async function reconcilePayments(options: { userId?: string; applicationId?: string; pages?: number; apply?: boolean } = {}) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) throw new Error('Paystack is not configured');
  const results = { scanned: 0, eligible: 0, repaired: 0, failed: 0, hasMore: false, errors: [] as string[] };
  const pages = Math.min(Math.max(options.pages || 20, 1), 100);
  for (let page = 1; page <= pages; page++) {
    const response = await fetch(`https://api.paystack.co/transaction?status=success&perPage=100&page=${page}`, {
      headers: { Authorization: `Bearer ${secret}` }, cache: 'no-store', signal: AbortSignal.timeout(15000),
    });
    const payload = await response.json();
    if (!response.ok || !payload.status || !Array.isArray(payload.data)) throw new Error('Unable to list Paystack transactions');
    const transactions = payload.data;
    results.scanned += transactions.length;
    for (const tx of transactions) {
      const metadata = tx.metadata || {};
      const field = (name: string) => metadata[name] || metadata.custom_fields?.find((f: any) => f.variable_name === name)?.value;
      const applicationId = field('application_id');
      const type = normalizePaymentType(field('payment_type') || field('fee_type'));
      if (!type || !applicationId || (options.applicationId && applicationId !== options.applicationId)) continue;
      if (options.userId && field('user_id') && field('user_id') !== options.userId) continue;
      results.eligible++;
      if (options.apply === false) continue;
      try {
        const { data: payment, error: paymentError } = await supabaseServer.from('payments').select('status,metadata').eq('reference', tx.reference).maybeSingle();
        const { data: app, error: appError } = await supabaseServer.from('applications').select('user_id,programme_code,form_fee_paid,hostel_fee_paid,exam_fee_paid,status,tuition_payment_status').eq('id', applicationId).maybeSingle();
        if (paymentError || appError || !app) throw new Error('Reconciliation database lookup failed');
        if (options.userId && app.user_id !== options.userId) continue;
        const synchronized = type === 'form_fee' ? app.form_fee_paid : type === 'hostel_fee' ? app.hostel_fee_paid :
          type === 'exam_fee' ? app.exam_fee_paid : type === 'tuition_fee' ? ['part_paid', 'fully_paid'].includes(app.tuition_payment_status) : ['fees_pending', 'active'].includes(app.status);
        if (payment?.status === 'success' && payment.metadata?.paystack_verified_at && synchronized) continue;
        const verified = await verifyPaystackTransaction(tx.reference);
        await processVerifiedPayment(verified, { userId: options.userId, applicationId, sendNotifications: false });
        results.repaired++;
      } catch (error: any) {
        results.failed++;
        results.errors.push(`${tx.reference}: ${error.message}`);
        console.error('[payment-reconciliation] repair failed', { reference: tx.reference, applicationId, message: error.message });
      }
    }
    results.hasMore = payload.meta?.pageCount ? page < Number(payload.meta.pageCount) : transactions.length === 100;
    if (!results.hasMore) break;
  }
  console.info('[payment-reconciliation]', results);
  return results;
}
