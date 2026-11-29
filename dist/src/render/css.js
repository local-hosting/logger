import { collectStyledParts } from "./styled-parts.js";
function pushCssPart(text, css, payload) {
    payload.text += `%c${text}`;
    payload.styles.push(css);
}
export function renderCss(spans, theme, tint, level, options = {}) {
    const parts = collectStyledParts(spans, theme, tint, level, options);
    const payload = { text: "", styles: [] };
    for (const part of parts) {
        pushCssPart(part.text, part.css, payload);
    }
    return payload;
}
//# sourceMappingURL=css.js.map