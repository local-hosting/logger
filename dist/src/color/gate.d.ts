import type { AnsiMode, ResolvedAnsiPalette } from "../types.js";
export type PrettyColorOptions = {
    forceColor?: boolean | undefined;
    plainStdout?: boolean | undefined;
    ansiMode?: AnsiMode | undefined;
};
/**
 * Read process.env without a bare `process` identifier so browser Vite
 * builds do not inject `vite-plugin-node-polyfills/shims/process` into
 * this package's dist (which cannot resolve that import from outside
 * the consumer's node_modules).
 */
/** @internal Shared by theme + ANSI gates; safe when `globalThis.process` is missing (browser). */
export declare function readEnv(): NodeJS.ProcessEnv;
/**
 * Pick palette. Default `auto` means truecolor (same as identity chrome).
 * Opt into 256/16 via `PINO_BLANC_ANSI` or `ansiMode` when the terminal cannot.
 */
export declare function resolveAnsiMode(options?: Pick<PrettyColorOptions, "ansiMode">): ResolvedAnsiPalette;
/** Whether pretty formatters emit ANSI (independent of NDJSON `plainStdout`). */
export declare function resolvePrettyColor(options?: PrettyColorOptions, plainTransport?: boolean): boolean;
export declare function supportsColors(env?: NodeJS.ProcessEnv): boolean;
export declare function resolveThemeIdFromEnv(env?: NodeJS.ProcessEnv): string | undefined;
//# sourceMappingURL=gate.d.ts.map