import { applySymbol } from "./symbol.js";
import { padEndDisplay } from "./pad.js";
export function chipSpan(input, symbolMap) {
    let text = input.text ?? "";
    if (!text && input.kind && input.body) {
        text = applySymbol(input.kind, input.body, symbolMap);
    }
    return {
        text,
        role: "chip",
        tintKey: input.tintKey,
        chrome: input.chrome ?? "inverted",
        kind: input.kind,
    };
}
export function leadingColumn(spans, width) {
    const first = spans[0];
    if (!first) {
        return spans;
    }
    const rest = spans.slice(1);
    const padded = {
        ...first,
        text: padEndDisplay(first.text, width),
    };
    return [padded, ...rest];
}
//# sourceMappingURL=chip.js.map