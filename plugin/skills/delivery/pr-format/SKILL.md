---
name: pr-format
description: "Pull request format preferences: a Conventional Commits title, a description with Summary, Changes, Expected behavior, and Notes sections, and a check of the squash title before merging. Use when opening a pull request, writing or changing its title or description, or preparing to merge."
---

# PR Format

## Overview

Standard pull request practice applies, and the agent and CI already handle pushing, opening, checks, and review comments. This skill only records the format to follow on top of it.

## Format

- Title the pull request as a Conventional Commit, `type(scope): subject`, following `git-strategy` for the type. Squash merges and automated releases use the title as the commit message, so choose the type by the effect on users.
- Write the description with these sections, in this order:
  - Summary: why the change exists and what it achieves, in one short sentence.
  - Changes: what was changed, grouped by area or file.
  - Expected behavior: a checklist of what the change must do, one item per behavior, each worded as a statement that it does what it says it must. Leave every item unticked, because the reviewer verifies them and the agent never checks its own. An item reads like `- [ ] A deleted note no longer appears in the list`. Do not list CI checks or unit tests.
  - Notes: risks, follow-ups, breaking changes, and linked issues. Include this section only when there is something to note.
- Update the title and description when the scope changes, so they match what will be merged.

## Before merging

- Confirm the squash commit title is the Conventional Commit intended for the release.
