import type { ResolvedAnsiPalette } from "../types.js";
export declare const ANSI_RESET = "\u001B[0m";
export declare function hexToAnsiFg(hex: string, bold?: boolean, palette?: ResolvedAnsiPalette): string;
export declare function hexToAnsiBg(hex: string, bold?: boolean, palette?: ResolvedAnsiPalette): string;
export declare function wrapAnsi(text: string, hex: string | undefined, palette?: ResolvedAnsiPalette): string;
/**
 * Chip open sequence: combined bg/fg SGR
 * (`48;2;r;g;b;38;2;r;g;b` in one CSI), not separate bg/fg opens.
 */
export declare function hexToAnsiChromeOpen(background: string, foreground: string, bold?: boolean, palette?: ResolvedAnsiPalette): string;
export declare function wrapAnsiChrome(text: string, background: string, foreground: string, bold?: boolean, palette?: ResolvedAnsiPalette): string;
//# sourceMappingURL=ansi.d.ts.map