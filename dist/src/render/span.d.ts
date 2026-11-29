import type { CreateLoggerOptions, LogSpan, LogTheme, TintResolver } from "../types.js";
export type SpanRenderContext = {
    theme: LogTheme;
    tint: TintResolver;
    level: string;
    options: CreateLoggerOptions;
};
export type ChipPaint = (text: string, background: string, foreground: string, bold?: boolean) => string;
export declare function resolveIdentityHex(span: LogSpan, tint: TintResolver): string | undefined;
export declare function resolveSpanHex(span: LogSpan, ctx: SpanRenderContext): string | undefined;
/**
 * Identity chip paint (event-column semantics):
 * - `prefix`: saturated glyph box + saturated body (actors)
 * - `fill`: white glyph box + 25% tinted body (resource `/` `_` subjects)
 */
export declare function renderChipParts(span: LogSpan, ctx: SpanRenderContext, paint: ChipPaint): string;
//# sourceMappingURL=span.d.ts.map