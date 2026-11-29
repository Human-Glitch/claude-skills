---
name: prd
description: "Break an implementation plan into phases, each a smaller problem with its own product requirements, saved in the current project's docs/ folder. The plan is one milestone: a roadmap milestone when one matches, otherwise an ad hoc milestone. Use when the task requires capturing a phased plan, preserving it for later implementation, or continuing from planning into execution."
---

# PRD

## Overview

Save the current plan in the workspace's `docs/` folder so it can be reviewed, reused, or executed later. Treat the plan as one milestone, either a roadmap milestone or an ad hoc milestone, and break it into phases, each a smaller problem. Prepare to hand off to a student agent.

State everything as clearly and concisely as possible. This is a working document, not a novel.

## Workflow

1. Use the current project root, not a fixed absolute path.
2. If `docs/ROADMAP.md` exists, read it and cross-reference it. If a roadmap milestone matches the plan, the purpose aligns with that milestone; if several could match, ask the user which one; if none match, the plan is an ad hoc milestone. The plan must never conflict with the roadmap: the architecture follows the roadmap's architectural choices, and the phases cover the matching milestone's features in its dependency order. If a decision made while planning changes the design, tell the user what would change in the roadmap and why, and ask them to confirm. Once confirmed, update `docs/ROADMAP.md` to match in the same change. If the user declines, change the plan to match the roadmap. If no roadmap exists, continue without comment.
3. Write the plan to `docs/`, creating the folder if it does not exist.
4. Use a clear markdown filename that matches the task.
5. Follow the structure below.

## Structure

1. Title: the plan name and the milestone it maps to, either a roadmap milestone or ad hoc.
2. Purpose: the high-level purpose of the entire plan, in a few sentences. It aligns with the matching roadmap milestone when there is one.
3. Architecture: the high-level architectural design. Add mermaid diagrams where they clarify structure or flow, such as components, sequences, or data flow. Skip them when they add nothing.
4. Design artifacts: only those that apply.
   - Mappings, such as requirements to phases, components to phases, or source to target.
   - Risks, each with a short mitigation.
   - Assumptions.
5. Phases: numbered and named, for example `Phase 1: Name`. Each phase has:
   - Goal: one sentence.
   - Tasks: bullets.
   - Acceptance criteria: checkboxes.
6. Next actions.

Purpose, Architecture, and Design artifacts together form the design brief that implementers reread before each phase.

## Rules

- Treat `docs/` as relative to the current workspace.
- Update an existing plan file when it already covers the same task.
- A roadmap is optional. Never require one, ask for one, or mention its absence. See the workflow for how the plan aligns with one.
- Each prd maps to one milestone. This mapping is how roadmap progress is shown.
- Keep every section short. Prefer bullets and tables over paragraphs.
- Do not repeat information across sections.
- Phases break the plan into smaller problems and are ordered so no phase depends on a later one.
