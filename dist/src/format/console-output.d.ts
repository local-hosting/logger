import type { ConsoleLeadingNewline, CreateLoggerOptions } from "../types.js";
export declare const CONSOLE_TRIPLE_COLOR_RESET = "\u001B[49m\u001B[39m\u001B[0m";
/** Leading newline unless `record[metaKey] === true` (e.g. `_noLeadingNewline`). */
export declare function consoleLeadingNewlineUnless(record: Record<string, unknown>, metaKey: string): boolean;
export declare function shouldLeadWithNewline(record: Record<string, unknown>, setting?: ConsoleLeadingNewline): boolean;
export declare function applyConsoleOutputHygiene(line: string, record: Record<string, unknown>, options: CreateLoggerOptions): string;
//# sourceMappingURL=console-output.d.ts.map