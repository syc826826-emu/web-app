/**
 * Tax rates in basis points (1/100th of a percent) per region code.
 * Kept in sync with orders-api's `src/domain/tax.ts` while it is extracted.
 */
export const TAX_RATES_BPS = Object.freeze({
  'US-CA': 725,
  'US-NY': 400,
  'US-TX': 625,
  GB: 2_000,
  DE: 1_900,
});

/**
 * Return the tax rate for a region code in basis points.
 * Region codes are matched case-insensitively.
 *
 * @param {string} region
 * @returns {number}
 */
export function taxRateBps(region) {
  const rate = TAX_RATES_BPS[String(region).toUpperCase()];
  if (rate === undefined) {
    throw new Error(`unknown region: ${region}`);
  }
  return rate;
}

/**
 * Compute tax in minor units (cents), rounded half up.
 *
 * @param {number} subtotalCents
 * @param {string} region
 * @returns {number}
 */
export function taxCents(subtotalCents, region) {
  return Math.round((subtotalCents * taxRateBps(region)) / 10_000);
}
