import { resolveBoxLayout } from "./box-presets.js";
const BAND_TOKEN_RE = /%(title|tx|version|ver|lv|level|subtitle|sub)%/g;
/** Strip drawing edge pad (`---` / spaces); leftover is the fillable content pattern. */
export function boxBandContentPattern(bandInner) {
    return bandInner.replace(/^[-\s]+/, "").replace(/[-\s]+$/, "");
}
/**
 * Hyphen/space-only `[----…]` bands in layout.yml are padding rows
 * (empty tinted bars above/below content).
 */
export function isBoxPaddingBand(bandInner) {
    return boxBandContentPattern(bandInner).length === 0;
}
/** Content bands only (skips hyphen-only padding rows). */
export function boxContentBands(bands) {
    return bands.filter((band) => !isBoxPaddingBand(band));
}
function formatVersion(version) {
    if (!version) {
        return "";
    }
    const trimmed = version.trim();
    if (!trimmed) {
        return "";
    }
    return /^v/i.test(trimmed) ? trimmed : `v${trimmed}`;
}
function tokenValue(name, fields) {
    switch (name) {
        case "title":
        case "tx":
            return fields.title?.trim() ?? "";
        case "version":
        case "ver":
            return formatVersion(fields.version);
        case "lv":
        case "level":
            return fields.level?.trim() ?? "";
        case "subtitle":
        case "sub":
            return fields.subtitle?.trim() ?? "";
        default: {
            const _never = name;
            return _never;
        }
    }
}
/** Fill a box-band inner (from layout.yml) and return the display text (no edge dashes). */
export function formatBoxBandText(bandInner, fields) {
    const pattern = boxBandContentPattern(bandInner);
    return pattern.replace(BAND_TOKEN_RE, (_, name) => tokenValue(name, fields));
}
/**
 * Title (+ optional subtitle) lines from a `config/layout.yml` box preset.
 * Padding bands (`[----…]`) are skipped when picking content.
 * @param boxLayout preset id: `default`, `complex`, or any name in layout.yml
 */
export function formatBoxBandLines(fields, boxLayout) {
    const preset = resolveBoxLayout(boxLayout);
    const content = boxContentBands(preset.bands);
    const titleBand = content[0] ?? "%title%";
    const subtitleBand = content[1];
    return {
        titleLine: formatBoxBandText(titleBand, fields),
        subtitleLine: subtitleBand
            ? formatBoxBandText(subtitleBand, fields)
            : (fields.subtitle?.trim() ?? ""),
        hasSubtitleBand: Boolean(subtitleBand),
        minBarWidth: preset.width,
    };
}
//# sourceMappingURL=box-bands.js.map