import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface PluginOptions {
  prepareCmd?: string;
  assets?: (string | { path: string })[];
  message?: string;
  successComment?: boolean;
  failComment?: boolean;
  releasedLabels?: boolean;
}

interface ReleaseConfig {
  branches: string[];
  plugins: (string | [string, PluginOptions])[];
}

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(repoRoot, ".releaserc.json"), "utf8")) as ReleaseConfig;

function pluginOptions(name: string): PluginOptions {
  const entry = config.plugins.find((plugin) => (Array.isArray(plugin) ? plugin[0] : plugin) === name);
  return Array.isArray(entry) ? entry[1] : {};
}

test("given the release config, when read, then it releases from main", () => {
  assert.deepEqual(config.branches, ["main"]);
});

test("given the release config, when prepared, then the version is synced before the package is built", () => {
  const { prepareCmd = "" } = pluginOptions("@semantic-release/exec");

  assert.match(prepareCmd, /sync-release-version\.ts \$\{nextRelease\.version\}.*build-openai\.ts/);
});

test("given the release config, when committing, then the synced manifests are committed with skip ci", () => {
  const { assets = [], message = "" } = pluginOptions("@semantic-release/git");

  assert.ok(assets.includes("plugin/.claude-plugin/plugin.json"));
  assert.ok(assets.includes("package.json"));
  assert.match(message, /\[skip ci\]/);
});

test("given the release config, when publishing, then the OpenAI package is attached to the release", () => {
  const { assets = [] } = pluginOptions("@semantic-release/github");

  assert.ok(assets.some((asset) => typeof asset !== "string" && asset.path === "dist/agentic-modus-operandi-openai.zip"));
});

test("given the release config, when publishing, then issue and pull request comments are disabled", () => {
  const options = pluginOptions("@semantic-release/github");

  assert.equal(options.successComment, false);
  assert.equal(options.failComment, false);
  assert.equal(options.releasedLabels, false);
});
