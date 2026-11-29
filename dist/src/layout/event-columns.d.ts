import type { EventColumnSpec, LogSpan } from "../types.js";
export declare function defaultEventColumnSpec(): EventColumnSpec;
/**
 * Pad or center-ellipsis plain text to an exact display width.
 */
export declare function formatFixedWidthColumn(text: string, max: number): string;
/** Event name column: truncates long names; does not pad short names. */
export declare function formatEventNameColumn(name: string, width?: number): string;
/** Pad short event names to column width (pretty alignment). */
export declare function padEventNameColumn(name: string, width?: number): string;
/**
 * Fixed-width emoji slot: leading space + emoji + pad + trailing space.
 * Empty emoji yields a blank column of `width` spaces.
 */
export declare function formatEmojiColumn(emoji: string | undefined, width?: number): string;
export declare function emojiColumnSpan(emoji: string | undefined, overrides?: EventColumnSpec): LogSpan | null;
export declare function eventIdentityGapSpan(overrides?: EventColumnSpec): LogSpan;
export declare function eventNameSpan(eventName: string, overrides?: EventColumnSpec): LogSpan;
/** Spans after identity chip on event row 1: [emoji?] gap eventName */
export declare function eventRowContentSpans(eventName: string, emoji?: string, overrides?: EventColumnSpec): LogSpan[];
/** Row-2 prefix after identity: blank emoji column + gap (no event name). */
export declare function eventRow2TailSpans(overrides?: EventColumnSpec): LogSpan[];
export declare function resolveEmojiFromMeta(meta?: unknown): string | undefined;
//# sourceMappingURL=event-columns.d.ts.map