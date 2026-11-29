/** NDJSON / bindings flag set by `PBLogger.event()` for custom pretty layout. */
export declare const PB_EVENT_KEY = "pbEvent";
/** When true, pretty transport rewrites the previous live block in-place (TTY CSI). */
export declare const PB_LIVE_REPLACE_KEY = "_liveReplace";
/** Structured message parts consumed by app `formatRecord` hooks (omitted from meta row). */
export declare const PB_MESSAGE_PARTS_KEY = "_pbMessageParts";
export declare function isPBEventRecord(record: Record<string, unknown> | undefined | null): boolean;
/** Control keys omitted from pretty JSON meta (not user payload). */
export declare const PB_CONTROL_META_KEYS: readonly ["_emoji", "_logTier", "_liveReplace", "_pbMessageParts"];
/** Default pino binding keys to omit when treating the record as user meta. */
export declare const PINO_BINDING_KEYS: readonly ["pbEvent", "level", "time", "module", "msg", "pid", "hostname", "v", "name"];
export declare function stripPinoBindings(record: Record<string, unknown> | undefined, extraKeys?: string[]): Record<string, unknown> | undefined;
//# sourceMappingURL=record.d.ts.map