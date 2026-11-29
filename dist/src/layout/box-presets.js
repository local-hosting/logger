import { COMPLEX_LAYOUT, DEFAULT_LAYOUT } from "./layout-ids.js";
import { getLayoutData } from "./layout-store.js";
/** Legacy ids map to current preset names. */
const BOX_ALIASES = {
    title: DEFAULT_LAYOUT,
    simple: DEFAULT_LAYOUT,
    session: COMPLEX_LAYOUT,
};
export function resolveBoxLayoutId(boxLayout) {
    if (!boxLayout || boxLayout === DEFAULT_LAYOUT) {
        return DEFAULT_LAYOUT;
    }
    return BOX_ALIASES[boxLayout] ?? boxLayout;
}
/** Resolve a box preset by id (`default`, `complex`, or any name in layout.yml). */
export function resolveBoxLayout(boxLayout) {
    const id = resolveBoxLayoutId(boxLayout);
    const layoutData = getLayoutData();
    const preset = layoutData.box[id];
    if (!preset) {
        const known = Object.keys(layoutData.box).join(", ");
        throw new Error(`Unknown box layout preset "${boxLayout}". Known: ${known}`);
    }
    return preset;
}
//# sourceMappingURL=box-presets.js.map