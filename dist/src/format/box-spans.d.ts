import type { ChipChrome, LogSpan } from "../types.js";
/** Frame width from `box.default` in layout.yml (live / mtime-cached). */
export declare function boxMinBarWidth(): number;
export type BoxSpansInput = {
    /** Box preset id: `default` or `complex`, or any name in layout.yml. */
    boxLayout?: string | undefined;
    /** App name: fills `%title%`. */
    title?: string | undefined;
    /** Semver (with or without `v`): fills `%version%`. */
    version?: string | undefined;
    /** Log level name: fills `%lv%`. */
    level?: string | undefined;
    /** Identity / alias: fills `%subtitle%` on complex. */
    subtitle?: string | undefined;
    /**
     * Preformatted title band (legacy). Used when `title`/`version`/`level` omitted.
     */
    appLine?: string | undefined;
    /** Preformatted subtitle (legacy). Used when `subtitle` omitted. */
    aliasLine?: string | undefined;
    /**
     * Optional extra identity row after the preset bands (not in layout.yml).
     */
    didLine?: string | undefined;
    barWidth?: number | undefined;
    /** DID or alias key for identity-tinted subtitle bands. */
    identityTintKey?: string | undefined;
    identityChrome?: ChipChrome | undefined;
};
/**
 * Box bar width from layout.yml (`box.*.width`).
 * Content length is ignored: all boxes share the configured max width.
 */
export declare function resolveBoxBarWidth(_titleLine?: string, _subtitleLine?: string, _didLine?: string, maxWidth?: number): number;
/**
 * Render a `box` preset from layout.yml as full-width tinted bars.
 *
 * Hyphen-only `[----…]` bands are padding rows (empty bars). Content bands
 * fill `%title%` / `%version%` / `%lv%` / `%subtitle%`. First content section
 * uses app chrome (white) with one closer pad beneath; further pads (above
 * subtitle) + later content use identity chrome.
 */
export declare function buildBoxSpans(input: BoxSpansInput): LogSpan[];
//# sourceMappingURL=box-spans.d.ts.map