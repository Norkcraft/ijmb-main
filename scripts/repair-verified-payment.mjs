// Emergency recovery: re-verifies Paystack on every run; never trusts supplied status.
const reference = process.argv[2];
const applicationId = process.argv[3];
if (!reference || !applicationId) throw new Error('Usage: node --env-file=<production env> scripts/repair-verified-payment.mjs <reference> <application UUID>');
const headers = { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json' };
async function db(path, options = {}) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${path}`, { ...options, headers: { ...headers, ...options.headers } });
  const body = await response.text();
  if (!response.ok) throw new Error(`Database ${response.status}: ${body}`);
  return body ? JSON.parse(body) : null;
}
const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } });
const payload = await response.json();
const tx = payload.data;
if (!response.ok || !payload.status || tx?.reference !== reference || tx.status !== 'success' || tx.currency !== 'NGN' || tx.metadata?.application_id !== applicationId || tx.metadata?.payment_type !== 'form_fee') throw new Error('Paystack validation failed');
const [app] = await db(`applications?id=eq.${encodeURIComponent(applicationId)}`);
const programmeCode = app?.programme_code || 'IJMB';
const [fee] = await db(`fees?programme_code=eq.${encodeURIComponent(programmeCode)}&name=eq.form_fee`);
const [profile] = await db(`profiles?id=eq.${app.user_id}&select=email`);
if (tx.metadata.user_id !== app.user_id || tx.amount !== Math.round(Number(fee.amount) * 100) || tx.customer?.email?.toLowerCase() !== profile.email?.toLowerCase()) throw new Error('Student ownership or amount mismatch');
const prior = await db(`payments?reference=eq.${encodeURIComponent(reference)}`);
if (prior.some(p => p.user_id !== app.user_id || p.application_id !== app.id || Number(p.amount) !== tx.amount / 100)) throw new Error('Existing reference conflict');
await db('payments?on_conflict=reference', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ reference, user_id: app.user_id, application_id: app.id, amount: tx.amount / 100, type: 'form_fee', fee_type: 'form_fee', programme_code: programmeCode, status: 'success', metadata: { ...tx.metadata, programme_code: programmeCode, currency: tx.currency, paystack_verified_at: new Date().toISOString(), paystack_paid_at: tx.paid_at, paystack_channel: tx.channel } }) });
await db(`applications?id=eq.${app.id}&user_id=eq.${app.user_id}`, { method: 'PATCH', body: JSON.stringify({ form_fee_paid: true, ...(['draft', 'payment_pending', 'payment_completed'].includes(app.status) && app.surname ? { status: 'submitted' } : {}), updated_at: new Date().toISOString() }) });
const [updated] = await db(`applications?id=eq.${app.id}&select=id,status,form_fee_paid`);
const saved = await db(`payments?reference=eq.${encodeURIComponent(reference)}&select=id,status,application_id,amount`);
if (!updated?.form_fee_paid || saved.length !== 1 || saved[0].status !== 'success') throw new Error('Repair read-back failed');
console.log(JSON.stringify({ reference, application: updated, payment: saved[0] }));
