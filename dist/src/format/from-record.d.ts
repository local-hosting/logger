import type { CreateLoggerOptions, LogSpan, PinoLogRecord } from "../types.js";
export type ResolvedPinoLine = {
    mode: "spans";
    spans: LogSpan[];
} | {
    mode: "line";
    line: string;
} | {
    mode: "empty";
};
export declare function resolvePinoLogLine(input: PinoLogRecord, options: CreateLoggerOptions, columns?: CreateLoggerOptions["columns"]): ResolvedPinoLine;
//# sourceMappingURL=from-record.d.ts.map