---
name: refactor
description: Restructure existing code without changing its behavior, planned and approved first, then done in small steps with the tests green and a commit after each step. Use when the user says refactor, clean up, restructure, simplify, reduce duplication, extract, rename across files, split or merge modules, or move code to match code-conventions or code-principles. Not for features or bug fixes, and not for the refactor step inside a test-driven-development cycle.
---

# Refactor

## Overview

Change the structure of code while its behavior stays identical. Plan the refactor and get the user's approval before editing anything. Then work in small steps, each verified by tests that already exist and committed on its own. The target structure comes from `code-conventions` and `code-principles`.

## Workflow

1. Understand the goal.
   - Name the structural problem, the target structure, and the principle or convention it serves.
   - If the user gave no specific goal, such as "clean this up", survey the code in scope, list the candidate refactors with the reason for each, and ask which to do. Do not pick for them.
   - Find every caller of anything whose interface or location will change.
   - If the target would change the design brief or the roadmap, tell the user what would change and ask them to confirm.

2. Check the safety net without editing anything.
   - Run the relevant tests and confirm they pass. Do not start from a red or flaky suite.
   - Identify behavior in scope that has no tests.

3. Plan and get approval.
   - Present the plan in chat using the template below before editing any file.
   - Add characterization tests for untested behavior as the first steps of the plan. They capture the intended contract, not known defects. Record a suspected bug under deferred work instead of pinning it in a test.
   - Wait for the user's explicit approval. Do not edit code until they approve.
   - If a step later needs to change the plan, stop, present the revised plan in the same template, and wait for approval again.

4. Refactor in small steps.
   - Make one structural change at a time, such as a move, rename, extraction, inlining, or deletion.
   - Run the check, test, and lint commands after each step and keep them green.
   - If a step breaks a test, undo the step and take a smaller one.
   - If a test must change its expectation, the behavior changed. Stop, revert that step, and handle it as a feature or a fix with `test-driven-development`.

5. Commit after each step.
   - Commit each verified step on its own, so the history is a series of small, revertible refactors.
   - Each commit must pass the `quality-gates` hook. Fix failures rather than bypassing it.
   - Keep refactor commits separate from any feature or fix.

6. Final check.
   - Run the full test suite and lint once more.
   - Report the commits made and the deferred work left out of scope.

## Plan template

```markdown
# Refactor plan: <short title>

## Goal
<The structural problem, the target structure, and the principle or convention it serves.>

## Scope
- In scope: <files and modules>
- Callers affected: <callers of anything whose interface or location changes>
- Out of scope: <anything nearby that stays untouched>

## Behavior that stays unchanged
- <Public interfaces, outputs, and side effects the refactor must preserve.>

## Safety net
- Existing tests: <the tests that guard this area and their current status>
- Characterization tests needed: <none, or the behavior to pin first>

## Steps
| # | Change | Guarding tests |
|---|---|---|
| 1 | <one structural change> | <tests that must stay green> |

## Risks and deferred work
- <Risks, and any bugs, features, or dependencies noted but out of scope.>
```

## Rules

- Never edit code before the user approves the plan.
- Never change behavior and structure in the same step or the same commit.
- Never add features, fix bugs, or add dependencies while refactoring. Note them and handle them separately.
- Do not refactor without a stated goal. Leave code alone that the goal does not touch.
- Do not add abstractions beyond what the goal needs. Prefer deleting or inlining over adding.
- The refactor step inside a `test-driven-development` cycle stays part of that cycle and does not need this skill.
