export function glyphSet(map) {
    if (!map) {
        return new Set();
    }
    return new Set(Object.values(map));
}
export function applySymbol(kind, body, map) {
    const trimmed = body.trim();
    if (!trimmed || !map) {
        return trimmed;
    }
    const glyph = map[kind];
    if (!glyph) {
        return trimmed;
    }
    if (trimmed.startsWith(glyph)) {
        return trimmed;
    }
    return `${glyph}${trimmed}`;
}
export function splitPrefix(tag, map) {
    const trimmed = tag.trim();
    if (!trimmed || !map) {
        return null;
    }
    const glyphs = glyphSet(map);
    const first = trimmed.charAt(0);
    if (!glyphs.has(first)) {
        return null;
    }
    const body = trimmed.slice(1);
    if (!body) {
        return null;
    }
    return { glyph: first, body };
}
//# sourceMappingURL=symbol.js.map