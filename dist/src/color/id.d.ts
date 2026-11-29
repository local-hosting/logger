export declare function hashString(input: string): number;
export declare function colorFromId(id: string, ramp: string[]): string;
/**
 * Like {@link colorFromId}, but walks the ramp to skip reserved swatches
 * (e.g. error/warn reds so module `[tags]` never look like level alerts).
 */
export declare function colorFromIdAvoiding(id: string, ramp: string[], avoid: ReadonlySet<string>): string;
//# sourceMappingURL=id.d.ts.map