import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkoutTotalCents } from './checkout.js';

test('adds tax from the shared package to the checkout total', () => {
  assert.equal(checkoutTotalCents(10_000, 'US-CA'), 10_725);
  assert.equal(checkoutTotalCents(10_000, 'us-ca'), 10_725);
  assert.equal(checkoutTotalCents(999, 'US-CA'), 1_071);
});

test('rejects unknown regions through the shared package', () => {
  assert.throws(() => checkoutTotalCents(10_000, 'MARS'), /unknown region: MARS/);
});
