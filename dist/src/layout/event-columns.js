import { GRID_DEFAULTS } from "./grid-defaults.js";
import { displayWidth } from "./width.js";
export function defaultEventColumnSpec() {
    return {
        emojiWidth: GRID_DEFAULTS.emoji,
        eventNameWidth: GRID_DEFAULTS.event,
        identityToContentGap: "  ",
        showEmoji: true,
    };
}
function resolveSpec(overrides) {
    const base = defaultEventColumnSpec();
    return { ...base, ...overrides };
}
/**
 * Pad or center-ellipsis plain text to an exact display width.
 */
export function formatFixedWidthColumn(text, max) {
    const cur = displayWidth(text);
    if (cur <= max) {
        return cur < max ? text + " ".repeat(max - cur) : text;
    }
    const sep = "...";
    const sepW = displayWidth(sep);
    const inner = max - sepW;
    if (inner < 2) {
        return sep.slice(0, max);
    }
    const left = Math.ceil(inner / 2);
    const right = inner - left;
    let i = 0;
    let leftChars = "";
    let leftW = 0;
    while (i < text.length && leftW < left) {
        const cp = text.codePointAt(i) ?? text.charCodeAt(i);
        const step = cp > 0xffff ? 2 : 1;
        const w = cp >= 0x1f300 && cp <= 0x1f9ff || cp >= 0x1fa70 && cp <= 0x1faff
            ? 2
            : 1;
        if (leftW + w > left) {
            break;
        }
        leftChars += text.slice(i, i + step);
        leftW += w;
        i += step;
    }
    let rightChars = "";
    let rightW = 0;
    let j = text.length;
    while (j > i && rightW < right) {
        const cp = text.codePointAt(j - 1) ?? text.charCodeAt(j - 1);
        const step = cp > 0xffff ? 2 : 1;
        const start = j - step;
        const w = cp >= 0x1f300 && cp <= 0x1f9ff || cp >= 0x1fa70 && cp <= 0x1faff
            ? 2
            : 1;
        if (rightW + w > right) {
            break;
        }
        rightChars = text.slice(start, j) + rightChars;
        rightW += w;
        j = start;
    }
    return leftChars + sep + rightChars;
}
/** Event name column: truncates long names; does not pad short names. */
export function formatEventNameColumn(name, width = GRID_DEFAULTS.event) {
    if (!name) {
        return name;
    }
    const w = displayWidth(name);
    if (w <= width) {
        return name;
    }
    return formatFixedWidthColumn(name, width);
}
/** Pad short event names to column width (pretty alignment). */
export function padEventNameColumn(name, width = GRID_DEFAULTS.event) {
    const formatted = formatEventNameColumn(name, width);
    const eventWidth = displayWidth(formatted);
    if (eventWidth < width) {
        return formatted + " ".repeat(width - eventWidth);
    }
    return formatted;
}
/**
 * Fixed-width emoji slot: leading space + emoji + pad + trailing space.
 * Empty emoji yields a blank column of `width` spaces.
 */
export function formatEmojiColumn(emoji, width = GRID_DEFAULTS.emoji) {
    const trimmed = emoji?.trim();
    if (!trimmed) {
        return " ".repeat(width);
    }
    const emojiW = displayWidth(trimmed);
    const pad = Math.max(0, 2 - emojiW);
    return ` ${trimmed}${" ".repeat(pad)} `;
}
export function emojiColumnSpan(emoji, overrides) {
    const { emojiWidth, showEmoji } = resolveSpec(overrides);
    if (!showEmoji) {
        return null;
    }
    return {
        text: formatEmojiColumn(emoji, emojiWidth),
        role: "emoji",
    };
}
export function eventIdentityGapSpan(overrides) {
    const { identityToContentGap } = resolveSpec(overrides);
    return { text: identityToContentGap ?? "  ", role: "message" };
}
export function eventNameSpan(eventName, overrides) {
    const { eventNameWidth } = resolveSpec(overrides);
    return {
        text: padEventNameColumn(eventName, eventNameWidth),
        role: "message",
    };
}
/** Spans after identity chip on event row 1: [emoji?] gap eventName */
export function eventRowContentSpans(eventName, emoji, overrides) {
    const spans = [];
    const emojiSpan = emojiColumnSpan(emoji, overrides);
    if (emojiSpan) {
        spans.push(emojiSpan);
    }
    spans.push(eventIdentityGapSpan(overrides));
    spans.push(eventNameSpan(eventName, overrides));
    return spans;
}
/** Row-2 prefix after identity: blank emoji column + gap (no event name). */
export function eventRow2TailSpans(overrides) {
    const { emojiWidth, showEmoji, identityToContentGap } = resolveSpec(overrides);
    const spans = [];
    if (showEmoji) {
        spans.push({
            text: " ".repeat(emojiWidth ?? GRID_DEFAULTS.emoji),
            role: "emoji",
        });
    }
    spans.push({
        text: identityToContentGap ?? "  ",
        role: "message",
    });
    return spans;
}
export function resolveEmojiFromMeta(meta) {
    if (!meta || typeof meta !== "object") {
        return undefined;
    }
    const record = meta;
    if (typeof record._emoji === "string" && record._emoji.trim()) {
        return record._emoji.trim();
    }
    return undefined;
}
//# sourceMappingURL=event-columns.js.map