import type { ChipChrome, LogSpan, PinoLogRecord, SymbolMap } from "../types.js";
export declare const EVENT_IDENTITY_META_KEYS: readonly ["_identity", "_identityPlain", "_identityRawAnsi", "_identityKind", "_identityBody", "_identityTintKey", "_identityChrome", "_identityRow2", "_identityRow2Plain", "_identityRow2RawAnsi", "_identityRow2Kind", "_identityRow2Body", "_identityRow2TintKey", "_identityRow2Chrome", "_metaText"];
export type ResolvedEventIdentity = {
    display: string;
    tintKey: string;
    chrome: ChipChrome;
    kind?: string | undefined;
};
export declare function resolveEventIdentity(record: PinoLogRecord, row: 1 | 2, symbolMap?: SymbolMap): ResolvedEventIdentity | null;
export declare function blankIdentityColumnSpan(identityWidth?: number): LogSpan;
export declare function identityColumnSpan(record: PinoLogRecord, row: 1 | 2, symbolMap?: SymbolMap, identityWidth?: number): LogSpan;
//# sourceMappingURL=identity-meta.d.ts.map