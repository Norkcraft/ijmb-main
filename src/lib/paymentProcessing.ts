import { paymentConfirmationEmail } from '@/lib/emailTemplates';
import { sendEmail } from '@/lib/resendClient';
import { supabaseServer } from '@/lib/supabaseServer';
import { assertVerifiedTransaction, assertPaymentBinding } from '@/lib/paymentValidation';
import { fetchExpectedFeeKobo } from '@/lib/feeResolver';
import { normalizeProgrammeCode, type ProgrammeCode } from '@/lib/programmes';

export type PaymentType = 'form_fee' | 'acceptance_fee' | 'tuition_fee' | 'hostel_fee' | 'exam_fee';
const aliases: Record<string, PaymentType> = {
  form: 'form_fee', form_fee: 'form_fee', registration_fee: 'form_fee',
  acceptance: 'acceptance_fee', acceptance_fee: 'acceptance_fee',
  tuition: 'tuition_fee', tuition_fee: 'tuition_fee',
  hostel: 'hostel_fee', hostel_fee: 'hostel_fee', exam: 'exam_fee', exam_fee: 'exam_fee',
};
const legacyType: Record<PaymentType, string> = {
  form_fee: 'form_fee', acceptance_fee: 'acceptance_fee', tuition_fee: 'tuition_fee',
  hostel_fee: 'hostel_fee', exam_fee: 'exam_fee',
};

export interface VerifiedPaystackTransaction {
  reference: string; status: string; amount: number; currency: string;
  paid_at?: string | null; channel?: string | null;
  customer?: { email?: string | null } | null;
  metadata?: Record<string, any> | null;
}
export interface ProcessingHints {
  userId?: string | null; applicationId?: string | null;
  paymentType?: string | null; programmeCode?: string | null; sendNotifications?: boolean;
}

export function normalizePaymentType(value: unknown): PaymentType | null {
  return typeof value === 'string' ? aliases[value.trim().toLowerCase()] || null : null;
}

function metadataField(metadata: Record<string, any>, name: string) {
  const direct = metadata?.[name];
  if (typeof direct === 'string' && direct.trim()) return direct.trim();
  const fields = Array.isArray(metadata?.custom_fields) ? metadata.custom_fields : [];
  const custom = fields.find((field: any) => field?.variable_name === name)?.value;
  return typeof custom === 'string' && custom.trim() ? custom.trim() : undefined;
}

async function syncApplication(app: any, type: PaymentType, amount: number, expectedAmount: number) {
  const updates: Record<string, any> = { updated_at: new Date().toISOString() };
  if (type === 'form_fee') {
    updates.form_fee_paid = true;
    if (['draft', 'payment_pending', 'payment_completed', 'paid_details_pending'].includes(app.status)) {
      updates.status = app.surname ? 'submitted' : 'draft';
    }
  } else if (type === 'acceptance_fee' && app.status === 'admitted') {
    updates.status = 'fees_pending';
  } else if (type === 'tuition_fee') {
    const { data: receipts, error } = await supabaseServer.from('payments').select('amount,type,fee_type,metadata')
      .eq('application_id', app.id).eq('status', 'success');
    if (error) throw new Error(`Tuition total lookup failed: ${error.message}`);
    const total = (receipts || []).filter(p => normalizePaymentType(p.metadata?.payment_type || p.fee_type || p.type) === 'tuition_fee')
      .reduce((sum, p) => sum + Math.round(Number(p.amount) * 100), 0);
    updates.tuition_payment_status = total >= expectedAmount ? 'fully_paid' : 'part_paid';
    updates.tuition_amount_paid = total / 100;
    if (total >= expectedAmount && ['admitted', 'fees_pending'].includes(app.status)) updates.status = 'active';
  } else if (type === 'hostel_fee') updates.hostel_fee_paid = true;
  else if (type === 'exam_fee') updates.exam_fee_paid = true;
  const { data, error } = await supabaseServer.from('applications').update(updates).eq('id', app.id)
    .eq('user_id', app.user_id).eq('status', app.status).select('id').maybeSingle();
  if (error) throw new Error(`Application synchronization failed: ${error.message}`);
  if (!data) throw new Error('Application changed during synchronization; retry required');
}

async function notifyStudent(userId: string, type: PaymentType, amount: number, reference: string, programmeCode: ProgrammeCode) {
  const [{ data: profile }, { data: authUser }] = await Promise.all([
    supabaseServer.from('profiles').select('full_name, email').eq('id', userId).maybeSingle(),
    supabaseServer.auth.admin.getUserById(userId),
  ]);
  const email = profile?.email || authUser?.user?.email;
  if (!email) return { sent: false, reason: 'missing_email' };
  const message = paymentConfirmationEmail(profile?.full_name || 'Student', amount, reference, type, programmeCode);
  const result = await sendEmail({
    to: email, subject: message.subject, html: message.html,
    emailType: `payment_confirmation:${reference}`,
    idempotencyKey: `payment-confirmation/${reference}`,
  });
  if (!result.success) throw new Error(`Payment synchronized but confirmation email failed for ${reference}`);
  return { sent: true };
}

export async function processVerifiedPayment(tx: VerifiedPaystackTransaction, hints: ProcessingHints = {}) {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('Payment processing requires a server service role');
  assertVerifiedTransaction(tx);
  const { data: existing, error: existingError } = await supabaseServer
    .from('payments').select('*').eq('reference', tx.reference).maybeSingle();
  if (existingError) throw new Error(`Payment lookup failed: ${existingError.message}`);
  const metadata = tx.metadata || {};
  const metadataUserId = metadataField(metadata, 'user_id');
  const applicationId = metadataField(metadata, 'application_id') || existing?.application_id;
  const type = normalizePaymentType(
    metadataField(metadata, 'payment_type') || metadataField(metadata, 'fee_type') ||
    existing?.metadata?.payment_type || existing?.fee_type || existing?.type,
  );
  if (!type) throw new Error(`Payment ${tx.reference} is missing fee metadata`);
  const existingType = normalizePaymentType(existing?.metadata?.payment_type || existing?.fee_type || existing?.type);
  if (existingType && existingType !== type) throw new Error('Payment reference is already bound to another fee');
  if (!applicationId) throw new Error(`No application is linked to payment ${tx.reference}`);
  const { data: app, error: appError } = await supabaseServer.from('applications').select('*').eq('id', applicationId).maybeSingle();
  if (appError || !app || !applicationId) throw new Error(`Application lookup failed: ${appError?.message || 'not found'}`);
  const userId = app.user_id;
  if (metadataUserId && metadataUserId !== userId) throw new Error(`Payment ${tx.reference} belongs to another application`);
  const programmeCode = normalizeProgrammeCode(app.programme_code);
  const centreId = app.assigned_centre_id || app.preferred_centre_id || null;
  const expectedAmount = await fetchExpectedFeeKobo(supabaseServer, programmeCode, type, centreId);
  // Installments are authorized by the application, never by a client amount.
  const permittedAmount = type === 'tuition_fee' && app.installments_allowed && tx.amount <= expectedAmount ? tx.amount : expectedAmount;
  assertPaymentBinding(tx, app, type, existing, { ...hints, paymentType: hints.paymentType ? normalizePaymentType(hints.paymentType) || hints.paymentType : undefined }, permittedAmount);

  const amount = tx.amount / 100;
  const mergedMetadata = {
    ...(existing?.metadata || {}), ...metadata, user_id: userId,
    application_id: applicationId, payment_type: type, programme_code: programmeCode,
    currency: tx.currency, paystack_status: tx.status, paystack_channel: tx.channel || null, paystack_paid_at: tx.paid_at || null,
    paystack_verified_at: new Date().toISOString(),
  };
  const { data: payment, error: paymentError } = await supabaseServer.from('payments').upsert({
    reference: tx.reference, user_id: userId, application_id: applicationId, amount,
    type: legacyType[type], fee_type: type, programme_code: programmeCode, status: 'success', metadata: mergedMetadata,
  }, { onConflict: 'reference' }).select('id').single();
  if (paymentError) throw new Error(`Payment persistence failed: ${paymentError.message}`);
  await syncApplication(app, type, amount, expectedAmount);
  const notification = hints.sendNotifications === false
    ? { sent: false, reason: 'disabled' }
    : await notifyStudent(userId, type, amount, tx.reference, programmeCode).catch(error => {
      console.error('[payment-notification]', { reference: tx.reference, message: error.message });
      return { sent: false, reason: 'delivery_failed' };
    });
  console.info('[payment-synchronized]', { reference: tx.reference, applicationId, paymentType: type, programmeCode });
  return { paymentId: payment.id, reference: tx.reference, paymentType: type, programmeCode, applicationId, userId, amount, notification };
}

export async function verifyPaystackTransaction(reference: string): Promise<VerifiedPaystackTransaction> {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) throw new Error('PAYSTACK_SECRET_KEY is not configured');
  const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` }, cache: 'no-store', signal: AbortSignal.timeout(15000),
  });
  const payload = await response.json();
  if (!response.ok || !payload?.status || !payload?.data) {
    throw new Error(payload?.message || `Paystack verification failed (${response.status})`);
  }
  assertVerifiedTransaction(payload.data, reference);
  return payload.data;
}
