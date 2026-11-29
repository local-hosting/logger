import type { CreateLoggerOptions, LogSpan, LogTheme, LogThemeId } from "../types.js";
export type BannerFields = {
    title: string;
    /** When set, uses `box.complex` (title + subtitle bands). */
    subtitle?: string | undefined;
    version?: string | undefined;
    level?: string | undefined;
    /** Override layout.yml box preset (`default` / `complex`). */
    boxLayout?: string | undefined;
};
/**
 * Layout.yml `box` bands as theme `roles.box` bars.
 * With `subtitle`, uses `box.complex` (pad + title + pad + subtitle + pad).
 * Two-content boxes keep the first section white (`banner` + app chrome);
 * later bands use theme box color.
 */
export declare function bannerLogSpans(titleOrFields: string | BannerFields, boxLayout?: string): LogSpan[];
/** Render a layout.yml `box` (default or complex when subtitle/version/level set). */
export declare function renderBannerLine(titleOrFields: string | BannerFields, theme?: LogThemeId | LogTheme, options?: CreateLoggerOptions): string;
//# sourceMappingURL=banner.d.ts.map