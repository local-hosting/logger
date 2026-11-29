/**
 * Build a {@link FormatRecord} that merges `module` from ctx and returns a full line string.
 */
export function defineFormatRecord(formatLine) {
    return (record, ctx) => {
        const merged = {
            ...record,
            module: record.module ?? ctx.module,
        };
        return formatLine(merged, ctx);
    };
}
//# sourceMappingURL=define-format-record.js.map