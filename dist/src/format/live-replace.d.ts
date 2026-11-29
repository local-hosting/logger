import { PB_LIVE_REPLACE_KEY } from "../record.js";
export { PB_LIVE_REPLACE_KEY };
export declare function isLiveReplaceRecord(record: Record<string, unknown> | undefined | null): boolean;
/** Visible terminal rows occupied by a pretty chunk (trailing newline counts). */
export declare function countTerminalLines(text: string): number;
/** CSI: move up `previousLines`, then erase to end of screen. */
export declare function liveReplacePrefix(previousLines: number): string;
/**
 * Per-stream tracker so successive `_liveReplace` ticks overwrite one block;
 * a non-live write commits the last block into scrollback.
 */
export declare class LiveReplaceTracker {
    #private;
    prepare(formatted: string, live: boolean): string;
    reset(): void;
}
//# sourceMappingURL=live-replace.d.ts.map