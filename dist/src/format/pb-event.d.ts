import type { CreateLoggerOptions, LogSpan, PinoLogRecord, SymbolMap } from "../types.js";
export declare function formatPBEventSpans(record: PinoLogRecord, ctx: {
    module: string;
    layout?: string | undefined;
    eventLayout?: string | undefined;
    symbolMap?: SymbolMap | undefined;
    eventIdentityWidth?: number | undefined;
}): LogSpan[];
export declare function pbEventFormatRecord(options: CreateLoggerOptions): CreateLoggerOptions["formatRecord"];
//# sourceMappingURL=pb-event.d.ts.map