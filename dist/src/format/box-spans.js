import { formatBoxBandText, isBoxPaddingBand } from "../layout/box-bands.js";
import { resolveBoxLayout } from "../layout/box-presets.js";
import { COMPLEX_LAYOUT } from "../layout/layout-ids.js";
import { centerInBar } from "../layout/center-bar.js";
/** Frame width from `box.default` in layout.yml (live / mtime-cached). */
export function boxMinBarWidth() {
    return resolveBoxLayout().width;
}
function inferBoxLayout(input) {
    if (input.boxLayout) {
        return input.boxLayout;
    }
    const wantsComplex = input.subtitle !== undefined ||
        input.aliasLine !== undefined ||
        input.version !== undefined ||
        input.level !== undefined ||
        Boolean(input.didLine?.trim());
    return wantsComplex ? COMPLEX_LAYOUT : undefined;
}
function resolveBoxFields(input) {
    return {
        title: input.title,
        version: input.version,
        level: input.level,
        subtitle: input.subtitle ?? input.aliasLine,
        appLine: input.appLine,
    };
}
/**
 * Box bar width from layout.yml (`box.*.width`).
 * Content length is ignored: all boxes share the configured max width.
 */
export function resolveBoxBarWidth(_titleLine, _subtitleLine, _didLine = "", maxWidth = boxMinBarWidth()) {
    return maxWidth;
}
function boxRow(text, barWidth, bannerChrome, tintKey) {
    return {
        text: centerInBar(text, barWidth),
        role: "banner",
        bannerChrome,
        ...(tintKey ? { tintKey } : {}),
    };
}
function pushBoxRow(spans, row) {
    spans.push({ text: "\n", role: "message" });
    spans.push(row);
}
/**
 * Render a `box` preset from layout.yml as full-width tinted bars.
 *
 * Hyphen-only `[----…]` bands are padding rows (empty bars). Content bands
 * fill `%title%` / `%version%` / `%lv%` / `%subtitle%`. First content section
 * uses app chrome (white) with one closer pad beneath; further pads (above
 * subtitle) + later content use identity chrome.
 */
export function buildBoxSpans(input) {
    const boxLayout = inferBoxLayout(input);
    const preset = resolveBoxLayout(boxLayout);
    const fields = resolveBoxFields(input);
    const hasStructured = fields.title !== undefined ||
        fields.version !== undefined ||
        fields.level !== undefined ||
        fields.subtitle !== undefined;
    // Fixed to layout.yml frame width so every box is even; long text truncates.
    const barWidth = input.barWidth ?? preset.width;
    const identityTintKey = input.identityTintKey ?? "";
    const identityChrome = input.identityChrome ?? "inverted";
    const spans = [{ text: "\n", role: "message" }];
    let contentOrdinal = 0;
    /** One white closer pad under the first content row; further pads use color. */
    let closedFirstSection = false;
    for (const band of preset.bands) {
        const padding = isBoxPaddingBand(band);
        let chrome;
        if (padding) {
            if (contentOrdinal === 0) {
                chrome = "app";
            }
            else if (contentOrdinal === 1 && !closedFirstSection) {
                chrome = "app";
                closedFirstSection = true;
            }
            else {
                chrome = identityChrome;
            }
        }
        else {
            chrome = contentOrdinal === 0 ? "app" : identityChrome;
        }
        let text = "";
        if (!padding) {
            if (!hasStructured && contentOrdinal === 0 && fields.appLine) {
                text = fields.appLine;
            }
            else if (!hasStructured &&
                contentOrdinal > 0 &&
                (fields.subtitle || input.aliasLine)) {
                text = fields.subtitle ?? input.aliasLine ?? "";
            }
            else {
                text = formatBoxBandText(band, {
                    title: fields.title,
                    version: fields.version,
                    level: fields.level,
                    subtitle: fields.subtitle,
                });
                if (contentOrdinal === 0 &&
                    fields.appLine &&
                    fields.title === undefined) {
                    text = fields.appLine;
                }
            }
            contentOrdinal += 1;
        }
        const tintKey = chrome === "app" ? undefined : identityTintKey || undefined;
        pushBoxRow(spans, boxRow(text, barWidth, chrome, tintKey));
    }
    if (input.didLine?.trim()) {
        pushBoxRow(spans, boxRow(input.didLine, barWidth, identityChrome, identityTintKey || undefined));
    }
    return spans;
}
//# sourceMappingURL=box-spans.js.map