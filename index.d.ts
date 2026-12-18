export declare const TAX_RATES_BPS: Readonly<Record<string, number>>;

/** Return the tax rate for a region code in basis points (case-insensitive). */
export declare function taxRateBps(region: string): number;

/** Compute tax in minor units (cents), rounded half up. */
export declare function taxCents(subtotalCents: number, region: string): number;
