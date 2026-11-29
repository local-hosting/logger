import type { CreateLoggerOptions, LogSpan, LogTheme, TintResolver } from "../types.js";
export type StyledPart = {
    text: string;
    css: string;
};
export declare function collectStyledParts(spans: LogSpan[], theme: LogTheme, tint: TintResolver, level: string, options?: CreateLoggerOptions): StyledPart[];
//# sourceMappingURL=styled-parts.d.ts.map