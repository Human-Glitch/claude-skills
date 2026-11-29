import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildOpenAiPackage } from "../scripts/services/build-openai.ts";

interface BuiltManifest {
  name: string;
  version: string;
  skills?: unknown;
  extensions: {
    "com.openai": {
      interface: {
        developerName: string;
        logo: string;
        composerIcon: string;
        privacyPolicyURL: string;
        shortDescription: string;
        displayName: string;
      };
    };
  };
}

function makeRepo(skills: [string, string][], { agents = true } = {}): string {
  const root = mkdtempSync(join(tmpdir(), "openai-build-"));
  mkdirSync(join(root, ".claude-plugin"), { recursive: true });
  writeFileSync(
    join(root, ".claude-plugin", "plugin.json"),
    JSON.stringify({
      name: "demo-skills",
      displayName: "Demo Engineering",
      version: "2.3.4",
      description: "Demo description",
      author: { name: "Demo Author" },
      license: "MIT",
      homepage: "https://example.com",
      repository: "https://example.com/repo",
      keywords: ["demo"],
      supportUrl: "https://example.com/support",
      privacyPolicyUrl: "https://example.com/privacy",
    }),
  );
  for (const [path, name] of skills) {
    const dir = join(root, "skills", path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "SKILL.md"), `---\nname: ${name}\ndescription: ${name} skill\n---\nbody\n`);
  }
  if (agents) {
    mkdirSync(join(root, "agents"), { recursive: true });
    writeFileSync(join(root, "agents", "reviewer.md"), "agent");
  }
  mkdirSync(join(root, "assets"), { recursive: true });
  writeFileSync(join(root, "assets", "logo.png"), "png");
  writeFileSync(join(root, "assets", "icon.png"), "png");
  return root;
}

test("given skills in category folders, when built, then each skill is flattened to skills/<name>", () => {
  const root = makeRepo([["planning/prd", "prd"], ["development/tdd", "tdd"]]);
  const out = join(root, "dist");

  buildOpenAiPackage({ root, outDir: out });

  const skillsDir = join(out, "openai", "demo-skills", "skills");
  assert.deepEqual(readdirSync(skillsDir).sort(), ["prd", "tdd"]);
  assert.ok(existsSync(join(skillsDir, "prd", "SKILL.md")));
  rmSync(root, { recursive: true });
});

test("given a skill with references, when built, then the references folder is preserved", () => {
  const root = makeRepo([["best-practices/test-strategy", "test-strategy"]]);
  mkdirSync(join(root, "skills", "best-practices", "test-strategy", "references"));
  writeFileSync(join(root, "skills", "best-practices", "test-strategy", "references", "GUIDE.md"), "guide");
  const out = join(root, "dist");

  buildOpenAiPackage({ root, outDir: out });

  const copied = join(out, "openai", "demo-skills", "skills", "test-strategy", "references", "GUIDE.md");
  assert.equal(readFileSync(copied, "utf8"), "guide");
  rmSync(root, { recursive: true });
});

test("given two skills with the same name, when built, then it throws a duplicate error", () => {
  const root = makeRepo([["planning/prd", "prd"], ["development/prd", "prd"]]);

  assert.throws(() => buildOpenAiPackage({ root, outDir: join(root, "dist") }), /duplicate/i);
  rmSync(root, { recursive: true });
});

test("given an agents folder, when built, then agents are excluded from the package", () => {
  const root = makeRepo([["planning/prd", "prd"]]);
  const out = join(root, "dist");

  buildOpenAiPackage({ root, outDir: out });

  assert.equal(existsSync(join(out, "openai", "demo-skills", "agents")), false);
  rmSync(root, { recursive: true });
});

test("given the claude manifest, when built, then plugin.json carries version and openai interface fields", () => {
  const root = makeRepo([["planning/prd", "prd"]]);
  const out = join(root, "dist");

  buildOpenAiPackage({ root, outDir: out });

  const manifest = JSON.parse(readFileSync(join(out, "openai", "demo-skills", "plugin.json"), "utf8")) as BuiltManifest;
  assert.equal(manifest.name, "demo-skills");
  assert.equal(manifest.version, "2.3.4");
  assert.equal(manifest.skills, undefined);
  const iface = manifest.extensions["com.openai"].interface;
  assert.equal(iface.developerName, "Demo Author");
  assert.equal(iface.logo, "./assets/logo.png");
  assert.equal(iface.composerIcon, "./assets/icon.png");
  assert.equal(iface.privacyPolicyURL, "https://example.com/privacy");
  assert.ok(iface.shortDescription.length <= 30);
  assert.equal(iface.displayName, "Demo Engineering");
  assert.ok(iface.displayName.length <= 30);
  rmSync(root, { recursive: true });
});

test("given assets, when built, then assets are copied into the package", () => {
  const root = makeRepo([["planning/prd", "prd"]]);
  const out = join(root, "dist");

  buildOpenAiPackage({ root, outDir: out });

  assert.ok(existsSync(join(out, "openai", "demo-skills", "assets", "logo.png")));
  assert.ok(existsSync(join(out, "openai", "demo-skills", "assets", "icon.png")));
  rmSync(root, { recursive: true });
});

test("given a built package, when zipped, then the zip exists next to the package folder", () => {
  const root = makeRepo([["planning/prd", "prd"]]);
  const out = join(root, "dist");

  const result = buildOpenAiPackage({ root, outDir: out, zip: true });

  assert.equal(result.zipPath, join(out, "demo-skills-openai.zip"));
  assert.ok(result.zipPath && existsSync(result.zipPath));
  rmSync(root, { recursive: true });
});
