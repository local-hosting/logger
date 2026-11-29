export const CONSOLE_TRIPLE_COLOR_RESET = "\x1b[49m\x1b[39m\x1b[0m";
/** Leading newline unless `record[metaKey] === true` (e.g. `_noLeadingNewline`). */
export function consoleLeadingNewlineUnless(record, metaKey) {
    return record[metaKey] !== true;
}
export function shouldLeadWithNewline(record, setting) {
    if (setting === undefined || setting === false) {
        return false;
    }
    if (setting === true) {
        return true;
    }
    return setting(record);
}
export function applyConsoleOutputHygiene(line, record, options) {
    let out = line;
    if (shouldLeadWithNewline(record, options.consoleLeadingNewline)) {
        out = `\n${out}`;
    }
    if (options.consoleColorReset === "triple") {
        out = `${out}${CONSOLE_TRIPLE_COLOR_RESET}`;
    }
    return out;
}
//# sourceMappingURL=console-output.js.map