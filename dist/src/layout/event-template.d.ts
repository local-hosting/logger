import type { LogSpan, PinoLogRecord, SymbolMap } from "../types.js";
export declare function splitEventLayoutTemplate(template: string): {
    row1: string;
    row2?: string | undefined;
};
export declare function eventLayoutUsesIdentity(template: string): boolean;
export declare function formatEventLayoutSpans(template: string, record: PinoLogRecord, ctx: {
    module: string;
    symbolMap?: SymbolMap | undefined;
    identityWidth?: number | undefined;
}): LogSpan[];
//# sourceMappingURL=event-template.d.ts.map