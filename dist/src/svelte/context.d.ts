import type { PBLogger } from "../types.js";
/** Context key for advanced `setContext` / `getContext` (mirrors Vue `pbLoggerKey`). */
export declare const pbLoggerKey: unique symbol;
export declare const PB_MISSING_CONTEXT = "getLogger/useLogger requires setPB in an ancestor component (e.g. root layout).";
export declare function setPB(logger: PBLogger): void;
export declare function getLogger(module?: string): PBLogger;
/** Alias of {@link getLogger} for API parity with React/Vue. */
export declare const useLogger: typeof getLogger;
//# sourceMappingURL=context.d.ts.map