import assert from 'node:assert/strict';
import test from 'node:test';
import { assertVerifiedTransaction, assertPaymentBinding } from '../src/lib/paymentValidation.ts';

const tx = { reference: 'REF1', status: 'success', amount: 1000000, currency: 'NGN' };
const app = { id: 'application-1', user_id: 'student-1' };
test('accepts only the successful server verified reference, amount and currency', () => {
  assert.doesNotThrow(() => assertVerifiedTransaction(tx, 'REF1'));
  for (const patch of [{ status: 'pending' }, { status: 'failed' }, { currency: 'USD' }, { amount: 0 }, { amount: 1.1 }, { reference: 'OTHER' }]) {
    assert.throws(() => assertVerifiedTransaction({ ...tx, ...patch }, 'REF1'));
  }
});
test('rejects underpayment, overpayment and unavailable fee configuration', () => {
  for (const expected of [999999, 1000001, NaN, 0]) assert.throws(() => assertPaymentBinding(tx, app, 'form_fee', null, {}, expected));
  assert.doesNotThrow(() => assertPaymentBinding(tx, app, 'form_fee', null, {}, 1000000));
});
test('rejects cross-account, cross-application and cross-fee requests', () => {
  for (const hints of [{ userId: 'other' }, { applicationId: 'other' }, { paymentType: 'tuition_fee' }]) assert.throws(() => assertPaymentBinding(tx, app, 'form_fee', null, hints, 1000000));
});
test('repeated reference keeps original ownership, application and amount', () => {
  const saved = { user_id: app.user_id, application_id: app.id, amount: 10000 };
  assert.doesNotThrow(() => assertPaymentBinding(tx, app, 'form_fee', saved, {}, 1000000));
  for (const patch of [{ user_id: 'other' }, { application_id: 'other' }, { amount: 5000 }]) assert.throws(() => assertPaymentBinding(tx, app, 'form_fee', { ...saved, ...patch }, {}, 1000000));
});
test('enforces programme binding when metadata or hints specify a programme and keeps legacy IJMB compatible', () => {
  const jupebApp = { id: 'app-jupeb', user_id: 'student-1', programme_code: 'JUPEB' };
  const jupebTx = { reference: 'REF-J', status: 'success', amount: 2000000, currency: 'NGN', metadata: { programme_code: 'JUPEB' } };
  assert.doesNotThrow(() => assertPaymentBinding(jupebTx, jupebApp, 'form_fee', null, { programmeCode: 'JUPEB' }, 2000000));
  // Mismatched metadata programme fails
  assert.throws(() => assertPaymentBinding({ ...jupebTx, metadata: { programme_code: 'IJMB' } }, jupebApp, 'form_fee', null, {}, 2000000), /programme/i);
  // Mismatched hint fails
  assert.throws(() => assertPaymentBinding(jupebTx, jupebApp, 'form_fee', null, { programmeCode: 'IJMB' }, 2000000), /programme/i);
  // Legacy IJMB transaction without metadata.programme_code remains accepted
  assert.doesNotThrow(() => assertPaymentBinding(tx, { ...app, programme_code: 'IJMB' }, 'form_fee', null, {}, 1000000));
});
