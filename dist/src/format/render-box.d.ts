import { type CssConsolePayload } from "../render/css.js";
import type { CreateLoggerOptions, LogSpan } from "../types.js";
export type RenderedBox = {
    mode: "ansi";
    line: string;
} | {
    mode: "css";
    payload: CssConsolePayload;
} | {
    mode: "plain";
    line: string;
};
/** Render box spans for Node or browser console. */
export declare function renderBoxBlock(spans: LogSpan[], options?: CreateLoggerOptions): RenderedBox;
export declare function writeBoxToConsole(rendered: RenderedBox, method?: "info" | "error"): void;
//# sourceMappingURL=render-box.d.ts.map