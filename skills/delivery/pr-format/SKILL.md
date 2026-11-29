---
name: pr-format
description: Pull request preferences: a Conventional Commits title, a description with Summary, Changes, Expected behavior, and Notes sections, and merge rules. Use when opening a pull request, writing or changing its title or description, or preparing to merge.
---

# PR Format

## Overview

Standard pull request practice applies, and the agent and CI already handle pushing, opening, checks, and review comments. This skill only records the preferences to follow on top of it.

## Preferences

- Title the pull request as a Conventional Commit, `type(scope): subject`, following `git` for the type and wording. Squash merges and automated releases use the title as the commit message, so choose the type by the effect on users.
- Write the description with these sections, in this order:
  - Summary: what changed and why, in a few bullets.
  - Changes: the notable changes, grouped by area or file.
  - Expected behavior: a checklist of what the change must do, one item per behavior, each worded as a statement that it does what it says it must. Leave every item unticked, because the reviewer verifies them and the agent never checks its own. An item reads like `- [ ] A deleted note no longer appears in the list`. Do not list CI checks or unit tests.
  - Notes: risks, follow-ups, breaking changes, and linked issues. Include this section only when there is something to note.
- Update the title and description when the scope changes, so they match what will be merged.

## Rules

- Open or push a pull request only when the user or the workflow asks for it.
- Merge only when the user asks. Before a squash merge, confirm the commit title is the Conventional Commit intended for the release.
- Do not force-push over a branch that is under review unless the user asks.
- Never put secrets or personal data in the title, description, or comments.
