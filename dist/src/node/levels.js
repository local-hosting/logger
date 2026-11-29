const PINO_LEVELS = {
    trace: "trace",
    debug: "debug",
    info: "info",
    warn: "warn",
    error: "error",
    fatal: "fatal",
};
export function toPinoLevel(level) {
    const l = level.toLowerCase();
    return PINO_LEVELS[l] ?? "info";
}
export function levelFromPinoNumber(n) {
    if (n <= 10)
        return "trace";
    if (n <= 20)
        return "debug";
    if (n <= 30)
        return "info";
    if (n <= 40)
        return "warn";
    if (n <= 50)
        return "error";
    return "fatal";
}
//# sourceMappingURL=levels.js.map