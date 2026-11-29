---
name: git
description: Git preferences for this workflow: branching only off the latest default branch, resolving conflicts without overwriting approved work, branch naming, Conventional Commits chosen by user-facing effect, and small commits. Use when creating a branch, staging or committing changes, or writing a commit message.
---

# Git

## Overview

Standard git practice applies. This skill only records the preferences to follow on top of it.

## Preferences

- Always branch off the latest default branch, fetched first, and never commit to it directly.
- Never branch off another branch. Every branch is idempotent: it depends on nothing but the default branch, so it can be reviewed and merged alone and in any order.
- If changes were made before branching, move them to the new branch in this order, then continue working:
  1. `git add .`
  2. `git stash`
  3. Create the branch off the latest default branch.
  4. `git stash pop`
- Resolve merge conflicts with the default branch before continuing other work. Keep the changes already approved on the default branch, and overwrite them only when the task explicitly requires it.
- Name branches `type/short-description` in lowercase with hyphens, using the work's commit type, such as `feat/git-skills` or `fix/gitignore-secrets`.
- One purpose per branch and one logical change per commit, with the tests passing at each commit.
- Write commit messages as Conventional Commits, with the body only when the reason is not obvious. Choose the type by the effect on users: `feat` for a new capability, `fix` for a correction, and the other types for changes that do not alter behavior. Mark breaking changes with `!` or a `BREAKING CHANGE:` footer.
- When committing, review the diff and stage files by name, leaving out unrelated edits and generated output.
- The commit must pass the `quality-gates` hook.

## Rules

- Never skip a hook, including with `--no-verify`.
- Never force-push a shared branch or the default branch, or rewrite pushed history, unless the user asks.
