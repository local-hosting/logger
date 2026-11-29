import { stripAnsi } from "../layout/width.js";
export function renderPlain(spans) {
    return spans.map((s) => s.text).join("");
}
export { stripAnsi };
export function stripAnsiForPlainOutput(text) {
    return stripAnsi(text)
        .replace(/\u001B\][^\u0007\u001B]*(\u0007|\u001B\\)/g, "")
        .replace(/\u001B\[[0-?]*[ -/]*[@-~]/g, "");
}
//# sourceMappingURL=plain.js.map