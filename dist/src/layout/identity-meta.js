import { GRID_DEFAULTS } from "./grid-defaults.js";
import { chipSpan } from "./chip.js";
import { padEndDisplay } from "./pad.js";
import { applySymbol, splitPrefix } from "./symbol.js";
export const EVENT_IDENTITY_META_KEYS = [
    "_identity",
    "_identityPlain",
    "_identityRawAnsi",
    "_identityKind",
    "_identityBody",
    "_identityTintKey",
    "_identityChrome",
    "_identityRow2",
    "_identityRow2Plain",
    "_identityRow2RawAnsi",
    "_identityRow2Kind",
    "_identityRow2Body",
    "_identityRow2TintKey",
    "_identityRow2Chrome",
    /** Preformatted payload text (e.g. compact JSON); skips jsonMetaSpans. */
    "_metaText",
];
function resolveIdentityWidth(width) {
    return width ?? GRID_DEFAULTS.identity;
}
function readChrome(value) {
    if (value === "fg" ||
        value === "inverted" ||
        value === "fill" ||
        value === "faint" ||
        value === "prefix") {
        return value;
    }
    return undefined;
}
function resolveIdentityText(record, row, symbolMap) {
    const prefix = row === 2 ? "_identityRow2" : "_identity";
    const kindKey = row === 2 ? "_identityRow2Kind" : "_identityKind";
    const bodyKey = row === 2 ? "_identityRow2Body" : "_identityBody";
    const kind = record[kindKey];
    const body = record[bodyKey];
    if (typeof kind === "string" && typeof body === "string") {
        return applySymbol(kind, body, symbolMap);
    }
    const direct = record[prefix];
    if (typeof direct === "string" && direct.trim()) {
        return direct.trim();
    }
    return "";
}
function chromeForDisplay(display, symbolMap) {
    return splitPrefix(display, symbolMap) ? "prefix" : "inverted";
}
export function resolveEventIdentity(record, row, symbolMap) {
    const display = resolveIdentityText(record, row, symbolMap);
    if (!display) {
        return null;
    }
    const tintKeyField = row === 2 ? "_identityRow2TintKey" : "_identityTintKey";
    const chromeField = row === 2 ? "_identityRow2Chrome" : "_identityChrome";
    const kindKey = row === 2 ? "_identityRow2Kind" : "_identityKind";
    const tintRaw = record[tintKeyField];
    const tintKey = typeof tintRaw === "string" && tintRaw.trim()
        ? tintRaw.trim()
        : display;
    const chrome = readChrome(record[chromeField]) ?? chromeForDisplay(display, symbolMap);
    const kind = typeof record[kindKey] === "string" ? String(record[kindKey]) : undefined;
    return { display, tintKey, chrome, kind };
}
export function blankIdentityColumnSpan(identityWidth) {
    const width = resolveIdentityWidth(identityWidth);
    return {
        text: padEndDisplay("", width),
        role: "message",
    };
}
export function identityColumnSpan(record, row, symbolMap, identityWidth) {
    const width = resolveIdentityWidth(identityWidth);
    const rawKey = row === 2 ? "_identityRow2RawAnsi" : "_identityRawAnsi";
    const rawAnsi = record[rawKey];
    if (typeof rawAnsi === "string" && rawAnsi.length > 0) {
        return { text: rawAnsi, role: "chip", raw: true };
    }
    const plainKey = row === 2 ? "_identityRow2Plain" : "_identityPlain";
    const plainColumn = record[plainKey];
    if (typeof plainColumn === "string" && plainColumn.length > 0) {
        const tintKeyField = row === 2 ? "_identityRow2TintKey" : "_identityTintKey";
        const chromeField = row === 2 ? "_identityRow2Chrome" : "_identityChrome";
        const tintRaw = record[tintKeyField];
        const tintKey = typeof tintRaw === "string" && tintRaw.trim() ? tintRaw.trim() : "";
        const chrome = readChrome(record[chromeField]) ?? "inverted";
        if (!tintKey.trim()) {
            return { text: plainColumn, role: "message" };
        }
        const kindKey = row === 2 ? "_identityRow2Kind" : "_identityKind";
        const kind = typeof record[kindKey] === "string" ? String(record[kindKey]) : undefined;
        return chipSpan({
            text: plainColumn,
            tintKey,
            chrome,
            kind,
        }, symbolMap);
    }
    const resolved = resolveEventIdentity(record, row, symbolMap);
    if (!resolved) {
        return blankIdentityColumnSpan(width);
    }
    const padded = padEndDisplay(resolved.display, width);
    if (!resolved.tintKey.trim()) {
        return { text: padded, role: "message" };
    }
    return chipSpan({
        text: padded,
        tintKey: resolved.tintKey,
        chrome: resolved.chrome,
        kind: resolved.kind,
    }, symbolMap);
}
//# sourceMappingURL=identity-meta.js.map