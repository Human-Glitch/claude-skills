import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { syncReleaseVersion } from "../scripts/services/sync-release-version.ts";

interface VersionedJson {
  name: string;
  version: string;
  license?: string;
}

function makeRepo(): string {
  const root = mkdtempSync(join(tmpdir(), "sync-version-"));
  mkdirSync(join(root, "plugin", ".claude-plugin"), { recursive: true });
  writeFileSync(join(root, "plugin", ".claude-plugin", "plugin.json"), `${JSON.stringify({ name: "demo", version: "1.0.0", license: "MIT" }, null, 2)}\n`);
  writeFileSync(join(root, "package.json"), `${JSON.stringify({ name: "demo", version: "1.0.0", private: true }, null, 2)}\n`);
  return root;
}

const readJson = (root: string, path: string): VersionedJson => JSON.parse(readFileSync(join(root, path), "utf8")) as VersionedJson;

test("given a release version, when synced, then the plugin manifest takes that version", () => {
  const root = makeRepo();

  syncReleaseVersion({ root, version: "1.2.0" });

  assert.equal(readJson(root, "plugin/.claude-plugin/plugin.json").version, "1.2.0");
  rmSync(root, { recursive: true });
});

test("given a release version, when synced, then package.json takes that version", () => {
  const root = makeRepo();

  syncReleaseVersion({ root, version: "1.2.0" });

  assert.equal(readJson(root, "package.json").version, "1.2.0");
  rmSync(root, { recursive: true });
});

test("given a release version, when synced, then other manifest fields are preserved", () => {
  const root = makeRepo();

  syncReleaseVersion({ root, version: "2.0.0" });

  const manifest = readJson(root, "plugin/.claude-plugin/plugin.json");
  assert.equal(manifest.name, "demo");
  assert.equal(manifest.license, "MIT");
  rmSync(root, { recursive: true });
});

test("given a prerelease version, when synced, then it is written as given", () => {
  const root = makeRepo();

  syncReleaseVersion({ root, version: "2.0.0-beta.1" });

  assert.equal(readJson(root, "plugin/.claude-plugin/plugin.json").version, "2.0.0-beta.1");
  rmSync(root, { recursive: true });
});

test("given no version, when synced, then it throws and leaves files unchanged", () => {
  const root = makeRepo();

  assert.throws(() => syncReleaseVersion({ root, version: "" }), /version/i);
  assert.equal(readJson(root, "plugin/.claude-plugin/plugin.json").version, "1.0.0");
  rmSync(root, { recursive: true });
});

test("given a version that is not semver, when synced, then it throws and leaves files unchanged", () => {
  const root = makeRepo();

  assert.throws(() => syncReleaseVersion({ root, version: "v1.2" }), /semantic version/i);
  assert.equal(readJson(root, "package.json").version, "1.0.0");
  rmSync(root, { recursive: true });
});
