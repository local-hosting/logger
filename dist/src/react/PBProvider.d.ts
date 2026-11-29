import type { ReactNode } from "react";
import type { PBLogger } from "../types.js";
export type PBProviderProps = {
    logger: PBLogger;
    children: ReactNode;
};
export declare function PBProvider({ logger, children }: PBProviderProps): import("react").JSX.Element;
//# sourceMappingURL=PBProvider.d.ts.map