import type { LogSpan, LogLevelName } from "../types.js";
/** Remove `%mt%` / `%meta%` (and their `[…]` cells) so text field parsing never sees them. */
export declare function stripMetaTokens(row: string): string;
/**
 * Standard text line. `%mt%` / `%meta%` may sit on row 1 (inline) or row 2
 * (stacked under pads). Meta is never passed through {@link formatLayoutSpans}.
 */
export declare function formatStandardSpans(level: LogLevelName, module: string, message: string, layout?: string, emoji?: string, record?: Record<string, unknown>): LogSpan[];
export declare function spansToPlain(spans: LogSpan[]): string;
//# sourceMappingURL=line.d.ts.map