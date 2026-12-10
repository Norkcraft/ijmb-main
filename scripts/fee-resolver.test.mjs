import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveFeeAmount, fetchExpectedFeeKobo } from '../src/lib/feeResolver.ts';

const programmeFees = [
  { programme_code: 'IJMB', name: 'form_fee', amount: 10000 },
  { programme_code: 'IJMB', name: 'acceptance_fee', amount: 30000 },
  { programme_code: 'IJMB', name: 'tuition_fee', amount: 350000 },
  { programme_code: 'IJMB', name: 'hostel_fee', amount: 150000 },
  { programme_code: 'IJMB', name: 'exam_fee', amount: 50000 },
  { programme_code: 'JUPEB', name: 'form_fee', amount: 20000 },
  { programme_code: 'JUPEB', name: 'acceptance_fee', amount: 30000 },
  { programme_code: 'JUPEB', name: 'tuition_fee', amount: 500000 },
  { programme_code: 'JUPEB', name: 'hostel_fee', amount: 150000 },
  { programme_code: 'JUPEB', name: 'exam_fee', amount: 50000 },
];

test('resolves IJMB and JUPEB fees independently', () => {
  assert.equal(resolveFeeAmount({ programmeCode: 'IJMB', feeType: 'form_fee', programmeFees }), 10000);
  assert.equal(resolveFeeAmount({ programmeCode: 'JUPEB', feeType: 'form_fee', programmeFees }), 20000);
  assert.equal(resolveFeeAmount({ programmeCode: 'IJMB', feeType: 'tuition_fee', programmeFees }), 350000);
  assert.equal(resolveFeeAmount({ programmeCode: 'JUPEB', feeType: 'tuition_fee', programmeFees }), 500000);
  assert.equal(resolveFeeAmount({ programmeCode: 'JUPEB', feeType: 'hostel_fee', programmeFees }), 150000);
  assert.equal(resolveFeeAmount({ programmeCode: 'JUPEB', feeType: 'exam_fee', programmeFees }), 50000);
});

test('JUPEB never inherits legacy IJMB centre tuition or hostel overrides', () => {
  const legacyCentreFee = { tuition_fee: 350000, hostel_fee: 150000 };
  // IJMB falls back to legacy centre fee when centre_programme_fees row is absent
  assert.equal(
    resolveFeeAmount({ programmeCode: 'IJMB', feeType: 'tuition_fee', programmeFees, legacyCentreFee }),
    350000
  );
  // JUPEB ignores legacyCentreFee completely and uses JUPEB fee (500,000)
  assert.equal(
    resolveFeeAmount({ programmeCode: 'JUPEB', feeType: 'tuition_fee', programmeFees, legacyCentreFee }),
    500000
  );
});

test('centre_programme_fees override applies strictly per matching programme and blocks inactive centres', () => {
  const jupebCentreRow = { centre_id: 'c1', programme_code: 'JUPEB', tuition_fee: 520000, hostel_fee: 150000, active: true };
  assert.equal(
    resolveFeeAmount({ programmeCode: 'JUPEB', feeType: 'tuition_fee', programmeFees, centreProgrammeFee: jupebCentreRow }),
    520000
  );
  // Inactive centre for IJMB returns null (fail closed)
  const inactiveIjmb = { centre_id: 'c2', programme_code: 'IJMB', tuition_fee: 0, hostel_fee: 0, active: false };
  assert.equal(
    resolveFeeAmount({ programmeCode: 'IJMB', feeType: 'tuition_fee', programmeFees, centreProgrammeFee: inactiveIjmb }),
    null
  );
});

test('fails closed (returns null / throws) when fee is missing or zero', async () => {
  assert.equal(
    resolveFeeAmount({
      programmeCode: 'JUPEB',
      feeType: 'form_fee',
      programmeFees: [{ programme_code: 'IJMB', name: 'form_fee', amount: 10000 }],
    }),
    null
  );
  assert.equal(
    resolveFeeAmount({
      programmeCode: 'JUPEB',
      feeType: 'form_fee',
      programmeFees: [{ programme_code: 'JUPEB', name: 'form_fee', amount: 0 }],
    }),
    null
  );

  const mockSupabase = {
    from() {
      return {
        select() { return this; },
        eq() { return this; },
        then(resolve) { return Promise.resolve({ data: [], error: null }).then(resolve); },
      };
    },
  };
  await assert.rejects(fetchExpectedFeeKobo(mockSupabase, 'JUPEB', 'form_fee'), /not configured/);
});
