import { jsx as _jsx } from "react/jsx-runtime";
import { PBLoggerContext } from "./context.js";
export function PBProvider({ logger, children }) {
    return (_jsx(PBLoggerContext.Provider, { value: logger, children: children }));
}
//# sourceMappingURL=PBProvider.js.map