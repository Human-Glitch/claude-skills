---
name: git
description: Git preferences for this workflow: branch naming, Conventional Commits messages, small single-purpose commits, and what never to do to history or hooks. Use when creating a branch, staging or committing changes, or writing a commit message.
---

# Git

## Overview

Standard git practice applies. This skill only records the preferences to follow on top of it.

## Preferences

- Always branch off the latest default branch, fetched first, and never commit to it directly.
- If changes were made before branching, move them to the new branch in this order, then continue working:
  1. `git add .`
  2. `git stash`
  3. Create the branch off the latest default branch.
  4. `git stash pop`
- Resolve merge conflicts with the default branch before continuing other work. Keep the changes already approved on the default branch, and overwrite them only when the task explicitly requires it.
- Name branches `type/short-description` in lowercase with hyphens, using the work's commit type, such as `feat/git-skills` or `fix/gitignore-secrets`.
- One purpose per branch and one logical change per commit, with the tests passing at each commit.
- Write commit messages as Conventional Commits: `type(scope): subject`, imperative and lowercase, 72 characters or fewer, with a body only when the reason is not obvious. Mark breaking changes with `!` or a `BREAKING CHANGE:` footer.
- Choose the type by the effect on users: `feat` for a new capability, `fix` for a correction, and `docs`, `chore`, `test`, `ci`, or `refactor` for changes that do not alter behavior. Follow `cicd` for how types map to release versions.
- Review the diff and stage files by name. Leave out unrelated edits and generated output.
- The commit must pass the `quality-gates` hook.

## Rules

- Commit and push only when the user or the active workflow, such as `implement`, calls for it.
- Never force-push a shared branch or the default branch, or rewrite pushed history, unless the user asks.
- Never skip a hook, including with `--no-verify`.
- Ask before any command that can lose work, such as `git reset --hard`, `git clean`, or deleting a branch.
- Never commit secrets, credentials, or `.env` files. Follow `security`.
- Add no comments.
