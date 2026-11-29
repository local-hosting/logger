import type { LogLayoutPreset } from "../types/layout.js";
export type { LogLayoutPreset } from "../types/layout.js";
export { COMPLEX_LAYOUT, DEFAULT_LAYOUT } from "./layout-ids.js";
/** Live text presets from `config/layout.yml` (mtime-cached). */
export declare function getLogLayoutPresets(): Record<string, LogLayoutPreset>;
/** Live event presets from `config/layout.yml` (mtime-cached). */
export declare function getLogEventLayoutPresets(): Record<string, LogLayoutPreset>;
/** Live view of text presets (mtime-cached yml). */
export declare const LOG_LAYOUT_PRESETS: Record<string, LogLayoutPreset>;
/** Live view of event presets (mtime-cached yml). */
export declare const LOG_EVENT_LAYOUT_PRESETS: Record<string, LogLayoutPreset>;
export declare function getDefaultLayout(): LogLayoutPreset;
export declare function getComplexLayout(): LogLayoutPreset;
/** First row of `text.default` (live from yml). */
export declare function getDefaultLogLayout(): string;
/** First row of `text.complex` (live from yml). */
export declare function getClassicLogLayout(): string;
export type LogLayoutPresetId = string;
export type LogEventLayoutPresetId = string;
export declare function resolveLayoutTemplate(layout?: string): string;
export declare function resolveEventLayoutTemplate(eventLayout?: string): string | undefined;
//# sourceMappingURL=presets.d.ts.map