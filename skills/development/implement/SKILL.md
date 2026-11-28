---
name: implement
description: Implement one or more phases from a provider MD plan in a markdown file using strict TDD (red-green-refactor) and test-strategy. Use when the user asks to "implement Phase X", continue from the most recent completed phase, or keep implementing phases sequentially from a plan .md file.
---

# Implement

## Overview

Implement one or more phases from a provider MD plan in a markdown file, executing TDD red-green-refactor cycles and enforcing the test-strategy skill throughout.

## Workflow

1. Confirm inputs.
   - Require a markdown plan file path.
   - If a phase identifier is provided, use it as the starting phase.
   - If no phase identifier is provided, continue from the most recent completed phase in the plan.
   - If there is no completed phase yet, start with the first phase in the plan.

2. Read and locate the phase or phase series.
   - Load the markdown file and find the section for the requested phase or the next incomplete phase after the most recent completed phase.
   - If the plan structure is ambiguous or multiple continuations are possible, ask the user how to proceed instead of inventing structure.

3. Before starting each phase, reread the design brief of the plan to ground your implementation choices.
   - If a decision during the phase would change the design brief, stop and tell the user what would change, including any affected roadmap the plan maps to, and ask them to confirm.
   - Once confirmed, update the design brief and the roadmap before continuing. If the user declines, change the implementation to match the design brief.

4. Derive acceptance criteria.
   - Extract the phase goals, checklist items, or success criteria from the markdown.
   - When continuing through multiple phases, derive criteria for each phase in order.
   - Summarize the criteria back to the user before coding.
   - When a plan includes acceptance criteria, apply the Acceptance Criteria rules below.

5. Plan TDD slices.
   - Break the current phase into small, independently testable slices.
   - For each slice, classify the test kind per test-strategy and mock only external boundaries with the framework's mocking tools.

6. Execute TDD cycles (repeat per slice).
   - Red: write a failing test, of the kind test-strategy allows for the slice, that captures the slice behavior.
   - Green: implement the minimal code to pass.
   - Refactor: clean up with tests still passing.
   - Run check, test, and lint commands after each cycle. Do not note which commands were used.
   - After each slice, update the markdown plan before starting the next slice.
   - Check off acceptance criteria only after each criterion has been validated.
   - Mark completed checklist items. Add notes only if there is a blocking issue (such as permissions) or if there were deviations from the plan.

7. Verify each phase.
   - After a phase passes verification, run the required lint, typecheck, and test commands for the affected workspace.

8. Commit each phase.
   - Do not commit until all acceptance criteria for the phase are validated and checked off in the plan.
   - A phase is not complete until all acceptance criteria are checked off and committed.
   - Commit that phase before moving on to the next one.
   - Do not begin any work, testing, or refactoring for a later phase until the current phase has been committed.
   - Never batch multiple phases into a single commit unless the user explicitly overrides this rule.
   - Include the plan name and phase identifier in the commit message.

9. Wrap up.
   - Report what changed, what remains, and any blockers or open questions.

## Acceptance Criteria

When a plan includes acceptance criteria, the following rules must be applied:

- All acceptance criteria must be validated before checking off.
- Do not commit until all acceptance criteria for the phase are validated and checked off in the plan.
- A phase is not complete until all acceptance criteria have been checked off and committed.

## Output Expectations

- Before starting each phase, reread the design brief of the plan to ground your implementation choices.
- Always follow TDD red-green-refactor cycles.
- Run check, test, and lint commands after each cycle. Do not note which commands were used.
- Always apply test-strategy for tests, mocks, and fixtures.
- When continuing from a plan, work through phases in order until the plan ends or the user explicitly requests a stopping point.
- Update the markdown plan after each TDD slice, not after committing the phase.
- Validate every acceptance criterion and check it off in the plan during the slice that satisfies it; do not commit before acceptance criteria are validated and checked off.
- After each verified phase is committed, report the commit hash and immediately proceed to the next phase if one remains.
- Commit messages must include the plan name and phase identifier.
- Do not mark a phase complete until all acceptance criteria are checked off and committed.
- Keep markdown updates concise and aligned to the existing plan format.
