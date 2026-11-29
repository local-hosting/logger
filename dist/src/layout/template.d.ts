import { type FieldAlign } from "./field-token.js";
import type { LogLayoutField, LogSpan, LogLevelName, PinoLogRecord } from "../types.js";
export type LayoutRowContext = {
    level: LogLevelName;
    module: string;
    message: string;
    emoji?: string | undefined;
    /** When set, `%id%` / `%identity%` resolve via identity column helpers. */
    record?: PinoLogRecord | undefined;
    identityWidth?: number | undefined;
};
type LayoutPart = {
    kind: "literal";
    text: string;
} | {
    kind: "field";
    field: LogLayoutField;
    align: FieldAlign;
    width?: number | undefined;
    minWidth?: number | undefined;
};
export declare function parseLogLayout(template: string): LayoutPart[];
export declare function resolveModuleAlign(parts: LayoutPart[], part: Extract<LayoutPart, {
    kind: "field";
}>): "left" | "right";
export declare function formatLayoutSpans(template: string, ctx: LayoutRowContext): LogSpan[];
export {};
//# sourceMappingURL=template.d.ts.map