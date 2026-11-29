import type { CreateLoggerOptions, LogSpan, LogTheme, PinoLogRecord, TintResolver } from "../types.js";
import { type StyledPart } from "./styled-parts.js";
export type { StyledPart } from "./styled-parts.js";
export { collectStyledParts } from "./styled-parts.js";
export declare function escapeHtml(text: string): string;
export declare function renderHtmlParts(parts: StyledPart[]): string;
export declare function renderHtml(spans: LogSpan[], theme: LogTheme, tint: TintResolver, level: string, options?: CreateLoggerOptions): string;
/** Inline CSS for a log host element (monospace, preserve layout pads, theme surface). */
export declare function htmlLogHostStyle(theme: LogTheme): string;
export declare function formatRecordHtml(record: PinoLogRecord, options?: CreateLoggerOptions): string | null;
//# sourceMappingURL=html.d.ts.map