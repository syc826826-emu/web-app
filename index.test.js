import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TAX_RATES_BPS, taxCents, taxRateBps } from './index.js';

test('exposes the tax table in basis points', () => {
  assert.equal(TAX_RATES_BPS['US-CA'], 725);
  assert.equal(taxRateBps('US-CA'), 725);
  assert.equal(taxRateBps('gb'), 2_000);
});

test('computes tax in cents, rounded half up', () => {
  assert.equal(taxCents(10_000, 'US-CA'), 725);
  assert.equal(taxCents(1_000, 'US-CA'), 73);
});

test('rejects unknown regions', () => {
  assert.throws(() => taxRateBps('MARS'), /unknown region: MARS/);
});
