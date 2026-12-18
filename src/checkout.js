import { taxCents } from '@syc826826-emu/shared-tax-table';

/**
 * Total for a checkout: subtotal plus tax from the shared tax table package.
 *
 * @param {number} subtotalCents
 * @param {string} region
 * @returns {number}
 */
export function checkoutTotalCents(subtotalCents, region) {
  return subtotalCents + taxCents(subtotalCents, region);
}
