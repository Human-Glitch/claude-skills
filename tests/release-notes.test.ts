import { test } from "node:test";
import assert from "node:assert/strict";
import { generateNotes } from "@semantic-release/release-notes-generator";
import { analyzeCommits } from "@semantic-release/commit-analyzer";

const BREAKING_HASH = "a1b2c3d4e5f60000000000000000000000000000";
const FIX_HASH = "b1b2c3d4e5f60000000000000000000000000000";

function makeCommit(hash: string, subject: string, body = "") {
  return {
    commit: { long: hash, short: hash.slice(0, 7) },
    tree: { long: "tree", short: "tree" },
    author: { name: "Dev", email: "dev@example.com", short: "2026-11-28" },
    committer: { name: "Dev", email: "dev@example.com", short: "2026-11-28" },
    subject,
    body,
    hash,
    message: body ? `${subject}\n\n${body}` : subject,
    gitTags: "",
    committerDate: new Date(),
  };
}

function makeContext() {
  return {
    cwd: process.cwd(),
    env: {},
    options: { repositoryUrl: "https://github.com/TwoBitFoundry/ai-engineering-skills" },
    lastRelease: {},
    nextRelease: { version: "1.0.0", gitTag: "v1.0.0", gitHead: BREAKING_HASH },
    commits: [
      makeCommit(BREAKING_HASH, "feat!: remove a skill", "BREAKING CHANGE: the skill is gone"),
      makeCommit(FIX_HASH, "fix: clarify a skill"),
    ],
    logger: { log: () => {}, error: () => {} },
  };
}

test("given conventional commits, when notes are generated with the preset, then features, fixes, and breaking changes are listed", async () => {
  const notes = await generateNotes({ preset: "conventionalcommits" }, makeContext());

  assert.match(notes, /### ⚠ BREAKING CHANGES/);
  assert.match(notes, /### Features\n\n\* remove a skill/);
  assert.match(notes, /### Bug Fixes\n\n\* clarify a skill/);
});

test("given a breaking commit, when commits are analyzed with the preset, then the release type is major", async () => {
  const releaseType = await analyzeCommits({ preset: "conventionalcommits" }, makeContext());

  assert.equal(releaseType, "major");
});
