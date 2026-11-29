export function parseLevelName(level) {
    const l = level.toLowerCase();
    if (l === "trace" ||
        l === "debug" ||
        l === "info" ||
        l === "warn" ||
        l === "error" ||
        l === "fatal") {
        return l;
    }
    return "info";
}
//# sourceMappingURL=parse-level.js.map