import { resolvePinoLogLine } from "../format/from-record.js";
import { createTintResolver, resolveTheme } from "../color/theme.js";
import { renderCss } from "../render/css.js";
import { PB_EVENT_KEY } from "../record.js";
import { parseLevelName } from "../parse-level.js";
function toPinoLevelNumber(level) {
    switch (level) {
        case "trace":
            return 10;
        case "debug":
            return 20;
        case "info":
            return 30;
        case "warn":
            return 40;
        case "error":
            return 50;
        case "fatal":
            return 60;
        default:
            return 30;
    }
}
function consoleMethod(level) {
    switch (level) {
        case "error":
        case "fatal":
            return "error";
        case "warn":
            return "warn";
        case "debug":
        case "trace":
            return "debug";
        default:
            return "info";
    }
}
/** Freeform text row: no pad-bracket column caps (avoids `clay...dge` / message ellipsis). */
const BROWSER_TEXT_LAYOUT = "%lv%  %md% %ms%";
export function createBrowserLogger(module = "app", options = {}) {
    const theme = resolveTheme(options.theme, options.themeOverrides);
    const tint = createTintResolver(theme, options.colorize, options.tint);
    const resolvedOptions = {
        ...options,
        layout: options.layout ?? BROWSER_TEXT_LAYOUT,
    };
    const applyRedact = (fields) => {
        const base = fields && typeof fields === "object" && !Array.isArray(fields)
            ? { ...fields }
            : {};
        return options.redact ? options.redact(base) : base;
    };
    const emit = (level, msg, fields) => {
        const levelName = parseLevelName(level);
        const record = {
            level: toPinoLevelNumber(levelName),
            msg,
            module,
            ...applyRedact(fields),
        };
        const resolved = resolvePinoLogLine(record, resolvedOptions);
        const method = consoleMethod(levelName);
        if (resolved.mode === "empty") {
            return;
        }
        if (resolved.mode === "line") {
            console[method](resolved.line);
            return;
        }
        const { text, styles } = renderCss(resolved.spans, theme, tint, levelName, resolvedOptions);
        console[method](text, ...styles);
    };
    const stubPino = {
        child: () => stubPino,
    };
    const api = {
        pino: stubPino,
        child(bindings) {
            return createBrowserLogger(bindings.module, resolvedOptions);
        },
        trace: (m, fields) => emit("trace", m, fields),
        debug: (m, fields) => emit("debug", m, fields),
        info: (m, fields) => emit("info", m, fields),
        warn: (m, fields) => emit("warn", m, fields),
        error: (m, fields) => emit("error", m, fields),
        fatal: (m, fields) => emit("fatal", m, fields),
        event: (m, fields) => emit("info", m, {
            ...applyRedact(fields),
            [PB_EVENT_KEY]: true,
        }),
    };
    return api;
}
//# sourceMappingURL=create.js.map