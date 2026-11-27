---
name: save-plans-to-docs
description: Save agent-generated plans into the current project's docs/ folder and use them as the handoff point from plan mode into auto-edit mode. Use when the task requires capturing a plan, preserving it for later implementation, or continuing from planning into execution.
---

# Save Plans To Docs

## Overview

Save the current plan in the workspace's `docs/` folder so it can be reviewed, reused, or executed later.

## Workflow

1. Use the current project root, not a fixed absolute path.
2. Write the plan to `docs/`, creating the folder if it does not exist.
3. Use a clear markdown filename that matches the task.
4. Include the concrete plan, assumptions, risks, and next actions.
5. If the plan is ready to implement, leave plan mode and continue in auto-edit mode without asking for extra permission.

## Rules

- Treat `docs/` as relative to the current workspace.
- Update an existing plan file when it already covers the same task.
- Keep the plan concise, structured, and implementation-oriented.
- Use this skill as explicit permission to switch from plan mode to auto-edit mode once the plan is saved.
