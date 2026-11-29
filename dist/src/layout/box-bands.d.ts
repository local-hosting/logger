export type BoxBandFields = {
    title?: string | undefined;
    version?: string | undefined;
    level?: string | undefined;
    subtitle?: string | undefined;
};
/** Strip drawing edge pad (`---` / spaces); leftover is the fillable content pattern. */
export declare function boxBandContentPattern(bandInner: string): string;
/**
 * Hyphen/space-only `[----…]` bands in layout.yml are padding rows
 * (empty tinted bars above/below content).
 */
export declare function isBoxPaddingBand(bandInner: string): boolean;
/** Content bands only (skips hyphen-only padding rows). */
export declare function boxContentBands(bands: string[]): string[];
/** Fill a box-band inner (from layout.yml) and return the display text (no edge dashes). */
export declare function formatBoxBandText(bandInner: string, fields: BoxBandFields): string;
export type BoxBandLines = {
    titleLine: string;
    subtitleLine: string;
    /** True when the preset has a second content band (e.g. `complex`). */
    hasSubtitleBand: boolean;
    minBarWidth: number;
};
/**
 * Title (+ optional subtitle) lines from a `config/layout.yml` box preset.
 * Padding bands (`[----…]`) are skipped when picking content.
 * @param boxLayout preset id: `default`, `complex`, or any name in layout.yml
 */
export declare function formatBoxBandLines(fields: BoxBandFields, boxLayout?: string): BoxBandLines;
//# sourceMappingURL=box-bands.d.ts.map