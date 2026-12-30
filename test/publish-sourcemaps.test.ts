import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

type PackManifest = {
  files: Array<{ path: string }>;
};

type SourceMapFile = {
  sources?: string[];
  sourceRoot?: string;
};

function packedPaths(): Set<string> {
  const raw = execFileSync(
    "npm",
    ["pack", "--dry-run", "--json", "--ignore-scripts"],
    { cwd: repoRoot, encoding: "utf8" },
  );
  const parsed = JSON.parse(raw) as PackManifest[];
  return new Set(parsed[0]!.files.map((file) => file.path));
}

describe("published sourcemaps", () => {
  it("packs every source file named by dist maps", () => {
    execFileSync("yarn", ["build"], { cwd: repoRoot, stdio: "pipe" });
    const packed = packedPaths();
    const maps = [...packed].filter((file) => file.endsWith(".js.map"));
    expect(maps.length).toBeGreaterThan(0);

    const missing: string[] = [];
    for (const mapPath of maps) {
      const map = JSON.parse(
        readFileSync(path.join(repoRoot, mapPath), "utf8"),
      ) as SourceMapFile;
      const mapDir = path.posix.dirname(mapPath);
      for (const source of map.sources ?? []) {
        const resolved = path.posix.normalize(
          path.posix.join(mapDir, map.sourceRoot ?? "", source),
        );
        if (!packed.has(resolved)) missing.push(`${mapPath} -> ${resolved}`);
      }
    }

    expect(missing).toEqual([]);
  }, 30_000);
});
