import type { ChipChrome, LogTheme } from "../types.js";
export declare const SURFACE_WHITE_HEX = "#ffffff";
export declare const SURFACE_INK_HEX = "#212121";
/** Fraction of identity hue retained on faint chip backgrounds. */
export declare const FAINT_BG_COLOR_WEIGHT = 0.12;
/** Fraction retained on soft fill chips. */
export declare const FILL_BG_COLOR_WEIGHT = 0.25;
export type ChromeColors = {
    background: string;
    foreground: string;
};
export declare function normalizeHex(hex: string): string;
export declare function blendHexWithWhite(hex: string, whiteWeight?: number): string;
export declare function blendHexWithBlack(hex: string, blackWeight?: number): string;
export declare function relativeLuminanceFromHex(hex: string): number;
export declare function isLightHex(hex: string): boolean;
export declare function contrastRatio(fgHex: string, bgHex: string): number;
/** Readable foreground for accent on a given background. */
export declare function readableForeground(backgroundHex: string, identityHex: string): string;
export declare function themeSurfaceHex(theme: LogTheme): string;
/** Theme box bar: `roles.box` as background with a readable foreground. */
export declare function boxChromeColors(theme: LogTheme): ChromeColors;
export declare function chromeColors(identityHex: string, chrome: ChipChrome, theme: LogTheme): ChromeColors;
//# sourceMappingURL=chrome.d.ts.map