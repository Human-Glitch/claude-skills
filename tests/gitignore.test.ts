import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

function isIgnored(path: string): boolean {
  return spawnSync("git", ["check-ignore", "--quiet", path], { cwd: repoRoot }).status === 0;
}

const secretPaths = [
  ".env",
  ".env.local",
  ".env.production",
  "services/api/.env",
  "server.pem",
  "private.key",
  "cert.p12",
  "store.pfx",
  "id_rsa",
  "id_ed25519",
  "credentials.json",
  "service-account.json",
  ".npmrc",
  ".aws/credentials",
  "secrets.yaml",
  "terraform.tfvars",
];

for (const path of secretPaths) {
  test(`given the path ${path}, when checked against .gitignore, then it is ignored`, () => {
    assert.equal(isIgnored(path), true);
  });
}

for (const path of [".env.example", ".env.sample", "package.json", "plugin/skills/best-practices/security/SKILL.md"]) {
  test(`given the path ${path}, when checked against .gitignore, then it is not ignored`, () => {
    assert.equal(isIgnored(path), false);
  });
}
