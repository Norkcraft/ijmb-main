import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const { default: ts } = await import('typescript').catch(() => import('../tmp/payment-tools/node_modules/typescript/lib/typescript.js'));
import { assertVerifiedTransaction, assertPaymentBinding } from '../src/lib/paymentValidation.ts';
import { resolveFeeAmount } from '../src/lib/feeResolver.ts';

function transpile(relPath) {
  const source = fs.readFileSync(new URL(relPath, import.meta.url), 'utf8');
  return ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
}

function fixture(programmeCode = 'IJMB') {
  const feesTable = [
    { programme_code: 'IJMB', name: 'form_fee', amount: 10000 },
    { programme_code: 'IJMB', name: 'tuition_fee', amount: 350000 },
    { programme_code: 'JUPEB', name: 'form_fee', amount: 20000 },
    { programme_code: 'JUPEB', name: 'tuition_fee', amount: 500000 },
  ];
  const state = {
    app: { id: 'app', user_id: 'student', programme_code: programmeCode, status: 'payment_pending', surname: 'Student', form_fee_paid: false },
    payments: new Map(),
    failApplication: false,
  };
  const db = {
    from(table) {
      let write, values;
      const filters = [];
      const query = {
        select() { return query; },
        eq(key, value) { filters.push([key, value]); return query; },
        upsert(data) { write = 'upsert'; values = data; return query; },
        update(data) { write = 'update'; values = data; return query; },
        async maybeSingle() { return query.run(); },
        async single() { return query.run(); },
        then(resolve, reject) { return query.run().then(resolve, reject); },
        async run() {
          if (table === 'fees') {
            const prog = filters.find(f => f[0] === 'programme_code')?.[1];
            const name = filters.find(f => f[0] === 'name')?.[1];
            const rows = feesTable.filter(r => (!prog || r.programme_code === prog) && (!name || r.name === name));
            return { data: rows, error: null };
          }
          if (table === 'centre_programme_fees') return { data: null, error: null };
          if (table === 'centres') return { data: { tuition_fee: 350000, hostel_fee: 150000 }, error: null };
          if (table === 'payments') {
            if (write) state.payments.set(values.reference, { id: 'receipt', ...values });
            return { data: state.payments.get(filters.find(f => f[0] === 'reference')?.[1] || values?.reference) || null };
          }
          if (table === 'applications') {
            if (write && state.failApplication) return { error: { message: 'database temporarily unavailable' } };
            if (!filters.every(([key, value]) => state.app[key] === value)) return { data: null };
            if (write) Object.assign(state.app, values);
            return { data: { ...state.app } };
          }
          throw new Error(`Unexpected table ${table}`);
        },
      };
      return query;
    },
  };

  const progExports = {};
  vm.runInNewContext(transpile('../src/lib/programmes.ts'), { exports: progExports, console });

  const feeExports = {};
  vm.runInNewContext(transpile('../src/lib/feeResolver.ts'), { exports: feeExports, console });

  const exports = {};
  vm.runInNewContext(transpile('../src/lib/paymentProcessing.ts'), {
    exports,
    process: { env: { SUPABASE_SERVICE_ROLE_KEY: 'test-only' } },
    console,
    require(name) {
      if (name.endsWith('paymentValidation')) return { assertVerifiedTransaction, assertPaymentBinding };
      if (name.endsWith('feeResolver')) return { ...feeExports, resolveFeeAmount };
      if (name.endsWith('programmes')) return progExports;
      if (name.endsWith('supabaseServer')) return { supabaseServer: db };
      if (name.endsWith('emailTemplates')) return {};
      if (name.endsWith('resendClient')) return { sendEmail() { throw new Error('Unexpected notification'); } };
      throw new Error(name);
    },
  });
  return { state, processPayment: exports.processVerifiedPayment };
}

const tx = { reference: 'REF', status: 'success', amount: 1000000, currency: 'NGN', metadata: { application_id: 'app', user_id: 'student', payment_type: 'form_fee' } };

test('duplicate verified callbacks keep one payment and unlock the application', async () => {
  const { state, processPayment } = fixture('IJMB');
  await processPayment(tx, { sendNotifications: false });
  await processPayment(tx, { sendNotifications: false });
  assert.equal(state.payments.size, 1);
  assert.equal(state.app.form_fee_paid, true);
  assert.equal(state.app.status, 'submitted');
  assert.equal(state.payments.get('REF').programme_code, 'IJMB');
});

test('a failed application update is recoverable by replaying the same reference', async () => {
  const { state, processPayment } = fixture('IJMB');
  state.failApplication = true;
  await assert.rejects(processPayment(tx, { sendNotifications: false }), /synchronization failed/);
  assert.equal(state.app.form_fee_paid, false);
  assert.equal(state.payments.size, 1);
  state.failApplication = false;
  await processPayment(tx, { sendNotifications: false });
  assert.equal(state.payments.size, 1);
  assert.equal(state.app.form_fee_paid, true);
});

test('invalid amount, currency and application cannot persist a payment', async () => {
  for (const patch of [{ amount: 100 }, { currency: 'USD' }, { metadata: { ...tx.metadata, application_id: 'another-app' } }]) {
    const { state, processPayment } = fixture('IJMB');
    await assert.rejects(processPayment({ ...tx, ...patch }, { sendNotifications: false }));
    assert.equal(state.payments.size, 0);
  }
});

test('JUPEB payment rejects IJMB 10k fee and accepts JUPEB 20k fee', async () => {
  const { state, processPayment } = fixture('JUPEB');
  // Paying IJMB ₦10,000 for a JUPEB application must fail
  await assert.rejects(
    processPayment({ ...tx, reference: 'REF-UNDER', amount: 1000000, metadata: { ...tx.metadata, programme_code: 'JUPEB' } }, { sendNotifications: false }),
    /does not match/
  );
  assert.equal(state.payments.size, 0);

  // Paying JUPEB ₦20,000 succeeds and stores programme_code = 'JUPEB'
  await processPayment({ ...tx, reference: 'REF-JUPEB', amount: 2000000, metadata: { ...tx.metadata, programme_code: 'JUPEB' } }, { sendNotifications: false });
  assert.equal(state.payments.size, 1);
  assert.equal(state.payments.get('REF-JUPEB').programme_code, 'JUPEB');
  assert.equal(state.app.form_fee_paid, true);
  assert.equal(state.app.status, 'submitted');
});
