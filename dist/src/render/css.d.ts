import type { CreateLoggerOptions, LogSpan, LogTheme, TintResolver } from "../types.js";
export type CssConsolePayload = {
    text: string;
    styles: string[];
};
export declare function renderCss(spans: LogSpan[], theme: LogTheme, tint: TintResolver, level: string, options?: CreateLoggerOptions): CssConsolePayload;
//# sourceMappingURL=css.d.ts.map