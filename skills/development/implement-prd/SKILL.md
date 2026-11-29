---
name: implement-prd
description: Implement one or more phases from a provider MD plan in a markdown file, using test-driven-development for each slice and one commit per phase. Use when the user asks to "implement Phase X", continue from the most recent completed phase, or keep implementing phases sequentially from a plan .md file.
---

# Implement

## Overview

Implement phases from a markdown plan in order. Each phase is built with `test-driven-development`, validated against its acceptance criteria, and committed before the next begins.

## Workflow

1. Confirm inputs.
   - Require a markdown plan file path.
   - If a phase identifier is provided, start there.
   - Otherwise continue from the most recent completed phase, or the first phase if none is complete.

2. Locate the phase.
   - Find the requested phase or the next incomplete one.
   - If the plan structure is ambiguous or multiple continuations are possible, ask the user instead of inventing structure.

3. Ground the phase.
   - Before each phase, reread the design brief of the plan.
   - If a decision would change the design brief, stop and tell the user what would change, including any affected roadmap, and ask them to confirm.
   - Once confirmed, update the design brief and the roadmap before continuing. If the user declines, change the implementation to match the design brief.

4. Derive acceptance criteria.
   - Extract the phase goals, checklist items, or success criteria.
   - Summarize them back to the user before coding.

5. Build with `test-driven-development`.
   - Apply `test-driven-development` to each slice of the phase.
   - Check off a criterion only after it is validated, during the slice that satisfies it.
   - Mark completed checklist items. Add notes only for blocking issues or deviations from the plan.

6. Evaluate the phase.
   - Run `evaluator` on the phase once every criterion is checked off and before committing. Skip it for small changes that `test-driven-development` exempts and for small revisions requested by the user.
   - On a fail, fix the findings, uncheck any criterion reported as not met or unverifiable, validate it again, and rerun `evaluator`.
   - Proceed to the commit only on a pass.

7. Commit the phase.
   - Commit only when every acceptance criterion is validated, checked off, and reviewed.
   - The commit must pass the `quality-gates` hook. Fix failures rather than bypassing it.
   - Include the plan name and phase identifier in the commit message.
   - Do not begin work on a later phase until the current one is committed.
   - Never batch phases into one commit unless the user explicitly overrides this.

8. Continue or wrap up.
   - Report the commit hash and proceed to the next phase if one remains, until the plan ends or the user requests a stop.
   - At the end, report what changed, what remains, and any blockers or open questions.

## Rules

- A phase is not complete until all acceptance criteria are checked off and committed.
- Keep plan updates concise and aligned to the existing plan format.
