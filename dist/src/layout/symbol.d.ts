import type { SymbolMap } from "../types.js";
export declare function glyphSet(map: SymbolMap | undefined): Set<string>;
export declare function applySymbol(kind: string, body: string, map: SymbolMap | undefined): string;
export type SplitPrefix = {
    glyph: string;
    body: string;
};
export declare function splitPrefix(tag: string, map: SymbolMap | undefined): SplitPrefix | null;
//# sourceMappingURL=symbol.d.ts.map