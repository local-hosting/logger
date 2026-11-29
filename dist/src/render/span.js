import { chromeColors, readableForeground, SURFACE_WHITE_HEX, } from "../color/chrome.js";
import { colorFromIdAvoiding } from "../color/id.js";
import { isJsonSyntaxTintKey, jsonSyntaxHex, levelHex, roleHex } from "../color/theme.js";
import { splitPrefix } from "../layout/symbol.js";
export function resolveIdentityHex(span, tint) {
    if (!span.tintKey) {
        return undefined;
    }
    return tint.resolve(span.tintKey) ?? undefined;
}
const ROW_LEVEL_EMPHASIS = new Set(["warn", "error"]);
/** Level hues reserved for alerts: never use these for module `[tags]`. */
const MODULE_TAG_RESERVED_LEVELS = ["warn", "error", "fatal"];
function rowEmphasisHex(ctx) {
    const level = ctx.level.trim().toLowerCase();
    if (!ROW_LEVEL_EMPHASIS.has(level)) {
        return undefined;
    }
    return levelHex(ctx.theme, level);
}
function alertLevelHexes(theme) {
    const out = new Set();
    for (const level of MODULE_TAG_RESERVED_LEVELS) {
        const hex = levelHex(theme, level);
        if (hex) {
            out.add(hex.toLowerCase());
        }
    }
    return out;
}
function isAlertLevelHex(theme, hex) {
    return alertLevelHexes(theme).has(hex.toLowerCase());
}
/** Per-module tint, skipping warn/error/fatal reds so tags ≠ alerts. */
function resolveModuleTagHex(tintKey, ctx) {
    const resolved = ctx.tint.resolve(tintKey);
    if (resolved && !isAlertLevelHex(ctx.theme, resolved)) {
        return resolved;
    }
    const avoided = colorFromIdAvoiding(tintKey, ctx.theme.tintRamp ?? [], alertLevelHexes(ctx.theme));
    if (!isAlertLevelHex(ctx.theme, avoided)) {
        return avoided;
    }
    return roleHex(ctx.theme, "module");
}
export function resolveSpanHex(span, ctx) {
    if (span.tintKey && isJsonSyntaxTintKey(span.tintKey)) {
        return jsonSyntaxHex(ctx.theme, span.tintKey) ?? ctx.tint.resolve(span.tintKey) ?? undefined;
    }
    const emphasis = rowEmphasisHex(ctx);
    if (emphasis &&
        !isJsonSyntaxTintKey(span.tintKey) &&
        (span.role === "level" || span.role === "module" || span.role === "message")) {
        return emphasis;
    }
    if (span.tintKey) {
        if (span.role === "module") {
            return resolveModuleTagHex(span.tintKey, ctx);
        }
        return ctx.tint.resolve(span.tintKey) ?? undefined;
    }
    if (span.role === "level") {
        return levelHex(ctx.theme, ctx.level.trim().toLowerCase());
    }
    return roleHex(ctx.theme, span.role);
}
/** Column trailing spaces keep the chip background (invisible pad). */
function paintWithColumnPad(text, background, foreground, paint, bold) {
    const trimmedEnd = text.trimEnd();
    const trailingPad = text.slice(trimmedEnd.length);
    const main = paint(trimmedEnd, background, foreground, bold);
    if (!trailingPad) {
        return main;
    }
    return `${main}${paint(trailingPad, background, background)}`;
}
/**
 * Identity chip paint (event-column semantics):
 * - `prefix`: saturated glyph box + saturated body (actors)
 * - `fill`: white glyph box + 25% tinted body (resource `/` `_` subjects)
 */
export function renderChipParts(span, ctx, paint) {
    const identity = resolveIdentityHex(span, ctx.tint);
    if (!identity) {
        return span.text;
    }
    const chrome = span.chrome ?? "inverted";
    const map = ctx.options.symbolMap;
    const trimmedEnd = span.text.trimEnd();
    const trailingPad = span.text.slice(trimmedEnd.length);
    if (chrome === "prefix") {
        const split = splitPrefix(trimmedEnd, map);
        if (split) {
            const glyphColors = chromeColors(identity, "prefix", ctx.theme);
            const bodyColors = chromeColors(identity, "inverted", ctx.theme);
            const glyph = paint(split.glyph, glyphColors.background, glyphColors.foreground, true);
            const body = paint(split.body, bodyColors.background, bodyColors.foreground);
            const pad = trailingPad
                ? paint(trailingPad, bodyColors.background, bodyColors.background)
                : "";
            return `${glyph}${body}${pad}`;
        }
    }
    if (chrome === "fill") {
        const split = splitPrefix(trimmedEnd, map);
        if (split) {
            const bodyColors = chromeColors(identity, "fill", ctx.theme);
            const glyphFg = readableForeground(SURFACE_WHITE_HEX, identity);
            const glyph = paint(split.glyph, SURFACE_WHITE_HEX, glyphFg);
            const body = paint(split.body, bodyColors.background, bodyColors.foreground);
            const pad = trailingPad
                ? paint(trailingPad, bodyColors.background, bodyColors.background)
                : "";
            return `${glyph}${body}${pad}`;
        }
    }
    const colors = chromeColors(identity, chrome, ctx.theme);
    return paintWithColumnPad(span.text, colors.background, colors.foreground, paint);
}
//# sourceMappingURL=span.js.map