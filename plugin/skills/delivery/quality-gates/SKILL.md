---
name: quality-gates
description: Set up and maintain quality gates, a pre-commit hook that checks and applies lint and runs the tests related to the changes made. Use when adding or changing a pre-commit hook, when a commit is blocked by a gate, or when a project needs fast local checks before code is committed.
---

# Quality Gates

## Overview

A quality gate is a pre-commit hook that checks and applies lint fixes, then runs the tests related to the changes being committed. A commit only succeeds when the gate passes. The gate is the fast local check; the CI pipeline still runs everything.

## Workflow

1. Check for an existing hook setup. Extend it instead of adding a second one.
2. If there is none, set up the hook with the stack's own hook tooling. After adding a package, follow code-conventions to upgrade it to the latest version.
3. Lint: run the project's lint command on the staged files with fixes applied, and stage the fixes.
4. Tests: run only the unit, integration, and UI tests related to the staged changes, using the testing framework's built-in related-tests support.
5. Verify the gate by committing a small change.

## When the Gate Fails

- Fix the cause and commit again, until the gate passes.
- Never skip or bypass the hook.
- Never weaken the gate to get a commit through.

## Rules

- Run related tests only. E2E tests and the full test suite are left to CI.
- Use the project's own lint and test commands. Do not hand-write hook scripts.
- Keep the gate fast.
- Never add comments to hook configuration.
