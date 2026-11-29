import { layoutData as bakedLayoutData } from "./layout.data.js";
let liveLoader = null;
let cacheClearHook = null;
/**
 * Node registers a yml mtime loader (see `layout-store.node.ts`).
 * Browser / unregistered uses baked `layout.data.ts` snapshot.
 */
export function setLayoutDataLoader(loader) {
    liveLoader = loader;
}
/** Node registers mtime-cache reset for tests. */
export function setLayoutCacheClearHook(hook) {
    cacheClearHook = hook;
}
/**
 * Active layout data. On Node (after {@link installNodeLayoutLoader}), reloads
 * `config/layout.yml` when its mtime changes. Browser uses the baked snapshot.
 */
export function getLayoutData() {
    if (liveLoader) {
        try {
            return liveLoader();
        }
        catch {
            return bakedLayoutData;
        }
    }
    return bakedLayoutData;
}
export function getTintMultiplier() {
    return getLayoutData().tint.multiplier;
}
/** Test helper: drop the node mtime cache (loader stays installed). */
export function clearLayoutCache() {
    cacheClearHook?.();
}
//# sourceMappingURL=layout-store.js.map