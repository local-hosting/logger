import { resolveEventLayoutTemplate } from "../layout/presets.js";
import { resolveEmojiFromMeta } from "../layout/event-columns.js";
import { formatEventLayoutSpans } from "../layout/event-template.js";
import { formatStandardSpans } from "../layout/line.js";
import { isPBEventRecord } from "../record.js";
export function formatPBEventSpans(record, ctx) {
    const eventTemplate = resolveEventLayoutTemplate(ctx.eventLayout);
    if (eventTemplate) {
        return formatEventLayoutSpans(eventTemplate, record, {
            module: ctx.module,
            symbolMap: ctx.symbolMap,
            identityWidth: ctx.eventIdentityWidth,
        });
    }
    // No event presets in layout data: use text layout (column widths from text.*).
    return formatStandardSpans("info", ctx.module, String(record.msg ?? ""), ctx.layout, resolveEmojiFromMeta(record), record);
}
export function pbEventFormatRecord(options) {
    return (record, ctx) => {
        if (!isPBEventRecord(record)) {
            return null;
        }
        return formatPBEventSpans(record, {
            module: ctx.module,
            layout: options.layout ?? ctx.options.layout,
            eventLayout: options.eventLayout ?? ctx.options.eventLayout,
            symbolMap: options.symbolMap ?? ctx.options.symbolMap,
            eventIdentityWidth: options.eventIdentityWidth ?? ctx.options.eventIdentityWidth,
        });
    };
}
//# sourceMappingURL=pb-event.js.map