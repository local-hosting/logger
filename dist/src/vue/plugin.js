import { pbLoggerKey } from "./key.js";
export const pbPlugin = {
    install(app, options) {
        app.provide(pbLoggerKey, options.logger);
    },
};
//# sourceMappingURL=plugin.js.map