import type { ChipChrome, LogSpan, SymbolMap } from "../types.js";
export type ChipSpanInput = {
    text?: string | undefined;
    kind?: string | undefined;
    body?: string | undefined;
    tintKey: string;
    chrome?: ChipChrome | undefined;
};
export declare function chipSpan(input: ChipSpanInput, symbolMap?: SymbolMap): LogSpan;
export declare function leadingColumn(spans: LogSpan[], width: number): LogSpan[];
//# sourceMappingURL=chip.d.ts.map