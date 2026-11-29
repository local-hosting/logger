import type { LogLayoutField } from "../types.js";
export type FieldAlign = "left" | "right" | "center" | "auto";
export type FieldModifiers = {
    align: FieldAlign;
    width?: number | undefined;
    minWidth?: number | undefined;
};
/** Short aliases map to canonical token names. Long names also accepted. */
export declare const FIELD_ALIASES: Record<string, string>;
export declare function canonicalizeFieldToken(token: string): string;
/** Text-line fields (`%lv%` / `%level%`, …). `%ev%` / `%event%` fill the message column. */
export declare function resolveLayoutField(token: string): LogLayoutField;
/** Parse `%field%`, `%field:18%`, `%field:12-34%`, `%field:18:center%`. */
export declare function parseFieldModifiers(field: string, clause: string | undefined): FieldModifiers;
export declare const LAYOUT_FIELD_RE: RegExp;
/** True if the template contains `%meta%` or `%mt%` (with optional modifiers). */
export declare function templateHasMeta(template: string): boolean;
/** True if the template contains `%identity%` or `%id%`. */
export declare function templateHasIdentity(template: string): boolean;
//# sourceMappingURL=field-token.d.ts.map