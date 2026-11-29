export type BracketAlign = "left" | "right" | "center";
export type ParsedBracketSlot = {
    kind: "pad";
    width: number;
} | {
    kind: "field";
    token: string;
    width: number;
    minWidth?: number | undefined;
    align: BracketAlign;
};
/**
 * Pad brackets: `[…]` is a column; width = characters inside the brackets.
 *
 * ```
 * [%lv%--][%mj%][%ms%------------------------------][--------------%md%]
 * [------][----][%mt%]
 * [----------- %id% -----------][%mj%][%ev%------------------------]
 * ```
 *
 * Align from padding around the token (spaces/dashes both sides: center,
 * only before: right, else left). Empty bracket becomes space pad.
 *
 * Spaces between `]` and `[` are real gutters in the output
 * (e.g. `][%mj%]  [%ev%` means two spaces between emoji and event).
 *
 * Legacy `| cell | cell |` rows are still expanded (same width/align rules)
 * so leftover pipe templates never print `|` literally.
 */
export declare function parseBracketSlot(inner: string): ParsedBracketSlot;
/** Rewrite `[…][…]` (or legacy `|…|`) rows into `%field:width:align%` tokens and space pads. */
export declare function expandPadBrackets(template: string): string;
//# sourceMappingURL=pad-brackets.d.ts.map