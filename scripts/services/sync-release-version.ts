import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SEMVER =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

const VERSIONED_FILES = ["plugin/.claude-plugin/plugin.json", "package.json"];

export interface SyncOptions {
  root: string;
  version?: string;
}

export function syncReleaseVersion({ root, version }: SyncOptions): void {
  if (!version) throw new Error("Missing release version");
  if (!SEMVER.test(version)) throw new Error(`"${version}" is not a semantic version`);

  const updates = VERSIONED_FILES.map((path) => {
    const fullPath = join(root, path);
    const data = JSON.parse(readFileSync(fullPath, "utf8")) as Record<string, unknown>;
    return { fullPath, contents: `${JSON.stringify({ ...data, version }, null, 2)}\n` };
  });

  for (const { fullPath, contents } of updates) writeFileSync(fullPath, contents);
}
