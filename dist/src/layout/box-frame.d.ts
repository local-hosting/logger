/**
 * Parse a visual `box` frame from layout.yml:
 *
 * ```
 * [------------------------------------------------]
 * [-------- %title% %version% - %lv% level --------]
 * [------------------------------------------------]
 * [------------------ %subtitle% ------------------]
 * [------------------------------------------------]
 * ```
 *
 * - One `[…]` per band
 * - Hyphen-only bands are padding rows (empty bars above/below content)
 * - Width = longest inner; minInner = shortest; pad = edge dashes/spaces on row 1
 * - Legacy `[pad][content][pad]` three-slot rows still accepted
 */
export type BoxMetrics = {
    width: number;
    minInner: number;
    pad: number;
    /** Inner text of each `[…]` band (title, subtitle, …). */
    bands: string[];
};
export declare function parseBoxFrame(source: string): BoxMetrics;
//# sourceMappingURL=box-frame.d.ts.map