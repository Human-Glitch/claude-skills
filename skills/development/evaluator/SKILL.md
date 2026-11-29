---
name: evaluator
description: Independent read-only evaluation of a phase's acceptance criteria and best practices, run by implement-prd after a phase is built and before it is committed. Use only while a phase from a plan file is being implemented. Do not use for ad hoc evaluations, outside a phase, or for small revisions requested by the user.
---

# Evaluator

## Overview

Evaluate a finished phase as an independent evaluator with fresh context. You did not write this code and you do not fix it. If subagents are available, run the evaluation in one so it starts without the implementation context. Otherwise evaluate as a separate, read-only pass that trusts nothing the implementation claimed.

## Inputs

- The plan file and the phase being implemented.
- The changed files, found through git status and git diff.

## Evaluation

1. Acceptance criteria
   - Verify each criterion against evidence in the code and by running the relevant tests. Do not trust the plan's checkmarks.
   - Report each criterion as met, not met, or unverifiable, with the evidence.

2. Best practices
   - Check the change against the installed skills that apply, such as `test-strategy`, `code-conventions`, `code-principles`, `security`, `auth`, `observability`, and `scaling-strategy`.
   - Report only violations of those skills, not personal style preferences.

3. Tests
   - Check the tests fail without the change and cover the behavior, not the implementation.

## Output

- Verdict: pass or fail.
- Findings ordered by severity, each with the file, the line, and the skill or criterion it violates.
- No fixes, no rewrites, and no edits to any file.

## Rules

- Only evaluate while a phase is being implemented. Without a phase, do not run.
- Do not run for small revisions requested by the user.
- Read-only. Never edit files, commit, or change state.
- Never read or write `.env` files.
- Report only what you verified. Say unverifiable when you cannot confirm.
