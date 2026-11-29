import { Writable } from "node:stream";
import type { FormatContext } from "../format-record.js";
export type PrettyTransportOptions = FormatContext & {
    destination?: NodeJS.WritableStream | undefined;
};
export default function build(opts?: PrettyTransportOptions): Writable;
//# sourceMappingURL=pretty.d.ts.map