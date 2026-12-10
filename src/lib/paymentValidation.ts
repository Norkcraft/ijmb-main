export function assertVerifiedTransaction(tx: any, reference?: string) {
  if (!tx || typeof tx.reference !== 'string' || !tx.reference || (reference && tx.reference !== reference)) throw new Error('Paystack reference mismatch');
  if (tx.status !== 'success') throw new Error('Paystack has not confirmed this payment');
  if (tx.currency !== 'NGN') throw new Error('Payment currency must be NGN');
  if (!Number.isSafeInteger(tx.amount) || tx.amount <= 0) throw new Error('Invalid Paystack amount');
}

function extractProgrammeCode(metadata: any): string | undefined {
  if (!metadata || typeof metadata !== 'object') return undefined;
  const direct = metadata.programme_code;
  if (typeof direct === 'string' && direct.trim()) return direct.trim().toUpperCase();
  const fields = Array.isArray(metadata.custom_fields) ? metadata.custom_fields : [];
  const custom = fields.find((field: any) => field?.variable_name === 'programme_code')?.value;
  return typeof custom === 'string' && custom.trim() ? custom.trim().toUpperCase() : undefined;
}

export function assertPaymentBinding(tx: any, app: any, type: string, existing: any, hints: any, expectedAmount: number) {
  if (!app || !app.user_id || (hints.userId && hints.userId !== app.user_id) ||
      (hints.applicationId && hints.applicationId !== app.id) ||
      (hints.paymentType && hints.paymentType !== type)) throw new Error('Payment application or account mismatch');
  const appProgramme = (typeof app.programme_code === 'string' && app.programme_code.trim() ? app.programme_code.trim().toUpperCase() : 'IJMB');
  const txProgramme = extractProgrammeCode(tx?.metadata);
  if (txProgramme && txProgramme !== appProgramme) throw new Error('Payment programme mismatch');
  if (hints?.programmeCode && String(hints.programmeCode).trim().toUpperCase() !== appProgramme) throw new Error('Payment programme mismatch');
  if (existing?.programme_code && String(existing.programme_code).trim().toUpperCase() !== appProgramme) {
    throw new Error('Payment reference is already bound to another programme');
  }
  if (existing && (existing.user_id !== app.user_id || (existing.application_id && existing.application_id !== app.id) ||
      Number(existing.amount) * 100 !== tx.amount)) throw new Error('Payment reference is already bound to different details');
  if (!Number.isSafeInteger(expectedAmount) || expectedAmount <= 0 || tx.amount !== expectedAmount) throw new Error('Payment amount does not match the configured fee');
}
