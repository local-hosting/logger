import type { ColumnDecorator, CreateLoggerOptions, PinoLogRecord } from "../types.js";
export type FormatContext = {
    options: CreateLoggerOptions;
    columns?: ColumnDecorator | undefined;
};
export declare function formatPinoLogLine(input: PinoLogRecord, ctx: FormatContext, plain?: boolean): string;
//# sourceMappingURL=format-record.d.ts.map