import type { FormatRecord, FormatRecordContext, PinoLogRecord } from "../types.js";
export type FormatRecordLineFn = (record: PinoLogRecord, ctx: FormatRecordContext) => string;
/**
 * Build a {@link FormatRecord} that merges `module` from ctx and returns a full line string.
 */
export declare function defineFormatRecord(formatLine: FormatRecordLineFn): FormatRecord;
//# sourceMappingURL=define-format-record.d.ts.map