import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { basename, join } from "node:path";

const SCHEMA_URL = "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json";
const DISPLAY_NAME_MAX = 30;
const SHORT_DESCRIPTION = "Engineering workflow skills";
const CATEGORY = "Developer Tools";

function findSkillDirs(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (existsSync(join(path, "SKILL.md"))) found.push(path);
    else found.push(...findSkillDirs(path));
  }
  return found;
}

function titleCase(name) {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function readSkillName(skillDir) {
  const text = readFileSync(join(skillDir, "SKILL.md"), "utf8");
  const match = text.match(/^---\r?\n[\s\S]*?^name:\s*(.+?)\s*$/m);
  return match ? match[1] : basename(skillDir);
}

function buildManifest(source) {
  const displayName = titleCase(source.name).slice(0, DISPLAY_NAME_MAX);
  const manifest = {
    $schema: SCHEMA_URL,
    name: source.name,
    version: source.version,
    description: source.description,
    author: source.author,
    license: source.license,
    homepage: source.homepage,
    repository: source.repository,
    keywords: source.keywords,
    extensions: {
      "com.openai": {
        interface: {
          displayName,
          shortDescription: SHORT_DESCRIPTION,
          longDescription: source.description,
          developerName: source.author.name,
          category: CATEGORY,
          capabilities: [],
          logo: "./assets/logo.svg",
          composerIcon: "./assets/icon.svg",
          websiteURL: source.homepage,
          supportURL: source.supportUrl,
          privacyPolicyURL: source.privacyPolicyUrl,
        },
      },
    },
  };
  return manifest;
}

export function buildOpenAiPackage({ root, outDir, zip = false }) {
  const source = JSON.parse(readFileSync(join(root, ".claude-plugin", "plugin.json"), "utf8"));
  const packageDir = join(outDir, "openai", source.name);
  rmSync(join(outDir, "openai"), { recursive: true, force: true });
  mkdirSync(join(packageDir, "skills"), { recursive: true });

  const seen = new Map();
  for (const skillDir of findSkillDirs(join(root, "skills"))) {
    const name = readSkillName(skillDir);
    if (seen.has(name)) {
      throw new Error(`Duplicate skill name "${name}" in ${seen.get(name)} and ${skillDir}`);
    }
    seen.set(name, skillDir);
    cpSync(skillDir, join(packageDir, "skills", name), { recursive: true });
  }

  const assetsDir = join(root, "assets");
  if (existsSync(assetsDir)) cpSync(assetsDir, join(packageDir, "assets"), { recursive: true });

  writeFileSync(join(packageDir, "plugin.json"), `${JSON.stringify(buildManifest(source), null, 2)}\n`);

  const result = { packageDir, skillCount: seen.size };
  if (zip) {
    const zipPath = join(outDir, `${source.name}-openai.zip`);
    rmSync(zipPath, { force: true });
    execFileSync("zip", ["-r", "-q", zipPath, source.name], { cwd: join(outDir, "openai") });
    result.zipPath = zipPath;
  }
  return result;
}
