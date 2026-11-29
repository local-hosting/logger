import type { Colorize, LogTheme, LogThemeId, TintResolver } from "../types.js";
export declare function resolveTheme(theme?: LogThemeId | LogTheme, overrides?: Partial<LogTheme>): LogTheme;
export declare function createTintResolver(theme: LogTheme, colorize?: Colorize, custom?: TintResolver): TintResolver;
export declare function levelHex(theme: LogTheme, level: string): string | undefined;
export declare function roleHex(theme: LogTheme, role: string): string | undefined;
export declare function isJsonSyntaxTintKey(tintKey: string | undefined): boolean;
/** Theme-aware hues for compact JSON meta rows (stacked `%mt%` on row 2). */
export declare function jsonSyntaxHex(theme: LogTheme, tintKey: string): string | undefined;
export declare function builtInThemeIds(): string[];
//# sourceMappingURL=theme.d.ts.map