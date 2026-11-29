import type { LayoutData } from "../types/layout.js";
type LayoutLoader = () => LayoutData;
/**
 * Node registers a yml mtime loader (see `layout-store.node.ts`).
 * Browser / unregistered uses baked `layout.data.ts` snapshot.
 */
export declare function setLayoutDataLoader(loader: LayoutLoader | null): void;
/** Node registers mtime-cache reset for tests. */
export declare function setLayoutCacheClearHook(hook: (() => void) | null): void;
/**
 * Active layout data. On Node (after {@link installNodeLayoutLoader}), reloads
 * `config/layout.yml` when its mtime changes. Browser uses the baked snapshot.
 */
export declare function getLayoutData(): LayoutData;
export declare function getTintMultiplier(): number;
/** Test helper: drop the node mtime cache (loader stays installed). */
export declare function clearLayoutCache(): void;
export {};
//# sourceMappingURL=layout-store.d.ts.map