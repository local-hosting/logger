import type { LogSpan } from "../types.js";
/** Display column where the `[module]` span begins for a layout template. */
export declare function trailingModuleColumnStart(layout?: string): number;
export declare function spansPlainWidth(spans: LogSpan[]): number;
/** `LEVEL` + single gap after level from a standard layout row. */
export declare function standardRowLeadSpans(row: LogSpan[]): LogSpan[];
/** Level + gap spans, then body in the message column, then aligned `[module]`. */
export declare function alignBodyBeforeTrailingModule(leadSpans: LogSpan[], bodySpans: LogSpan[], moduleSpan: LogSpan): LogSpan[];
//# sourceMappingURL=trailing-module.d.ts.map