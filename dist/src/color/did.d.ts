import type { Colorize } from "../types.js";
/**
 * Deterministic mid-range hex from a string seed (identity palette).
 * Stable hashing suitable for DID / identity tint keys (`generateColorFromString`).
 */
export declare function generateColorFromString(str: string): string;
/** Multibase key body without leading `z`/`Z` (signing DID identifier). */
export declare function didColorSeed(did: string): string;
/** Hex for a `did:…` tint key, or `null` when the id is not a DID. */
export declare function colorFromDid(id: string): string | null;
/**
 * Default {@link Colorize}: DID tint keys use the identity palette;
 * everything else keeps the theme ramp hex.
 */
export declare const didColorize: Colorize;
//# sourceMappingURL=did.d.ts.map