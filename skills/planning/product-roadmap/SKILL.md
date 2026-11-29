---
name: product-roadmap
description: Collaboratively define an engineering project, scope it, and organize the work into lifecycle milestones (proof of concept, MVP, beta, open beta, production) whose order never conflicts. Use when the user wants to define a product's direction, scope its features and architecture, or build a roadmap before phasing work with prd.
---

# Product Roadmap

## Overview

Run a guided planning conversation that produces `docs/ROADMAP.md`. The goal is to define an engineering project, scope it, and organize the work into lifecycle milestones whose order does not conflict.

Think of the roadmap as a blueprint with an order to building: choose the location, build the foundation, then the pipes, then the wiring, then the walls, then the paint, then the features. Each lifecycle milestone is a vertical slice that builds only the layers it needs, in that order. Never plan whole layers up front as their own milestones.

Move from broad to specific: each section's decisions inform the next. Ask multiple-choice questions, propose defaults for anything the engineer does not answer, and record them as assumptions. Stay at the level of product direction. Do not go into edge cases, implementation details, or project management.

## Blueprint Layers

| Layer | Meaning in software |
|---|---|
| Site | What the product is, who it is for, where it runs |
| Foundation | Stack, core architecture, data model, environments |
| Pipes | Data flow, storage, integrations with external systems |
| Wiring | Cross-cutting infrastructure such as auth, messaging, configuration, observability |
| Walls | Core domain logic and the structure of the user-facing surface |
| Paint | Branding, identity, voice, visual polish |
| Features | The product capabilities built on everything above |

## Lifecycle Milestones

| Milestone | What it proves | Whose reaction counts |
|---|---|---|
| Proof of concept | The riskiest technical or product assumption holds | The engineer and technical peers |
| MVP | The core value works end to end | First real users, a small group |
| Beta | The product holds up and the feature set is right | A closed, invited group |
| Open beta | It works at wider scale, with polish and branding | The public, opt-in |
| Production | Full feature coverage, ready for general release | All users |

- Internal products (tools for the engineer's own team or company) default to proof of concept, MVP, and production. A beta is optional and means a pilot with one team.
- External products (customers or the public) default to all five milestones.
- The engineer may add or drop milestones. Record the choice as an assumption.

## Workflow

1. Use the current project root. Load `docs/ROADMAP.md` if it exists and treat answered sections as settled.
2. Work through the sections in order, one at a time.
3. Ask each section's questions with AskUserQuestion, up to 4 per call. Give 2-4 options per question, put the recommended option first, and rely on the built-in other option for free-form answers.
4. When an answer is missing or vague, propose a default, mark it as an assumption, and move on.
5. After each section, summarize the decisions and confirm before continuing. Use the summary to make the next section's questions more specific.
6. If the engineer changes an earlier answer, flag which later sections depend on it and offer to revisit them.
7. Write or update `docs/ROADMAP.md` as each section is confirmed.
8. At the end, list the assumptions for review and offer to hand each milestone to prd.

## Sections

1. Product definition (site): what the product is, the problem it solves, who it is for, the kind of product (web app, API, CLI, mobile, library), whether it is internal or external, where it runs, what success looks like, and the riskiest assumption.
2. Lifecycle milestones: propose the milestone set from the internal or external answer and confirm it.
3. Desired product features: features grouped by problem domain, each with a one-line outcome that serves the problem and audience.
4. Architectural choices (foundation, pipes, wiring, walls): stack, major components, key boundaries, and the main decisions with rationale.
5. Branding and identity (paint): name, positioning, voice and tone, visual direction. Note what is minimal in early milestones and what matures later.
6. Milestone plan: for each milestone, record the goal, the problem domains and features it covers and how far each is hardened, the layers it touches, and the exit condition. The first milestone must address the riskiest assumption from section 1.

## Rules

- Treat `docs/` as relative to the current workspace.
- Milestones are vertical slices sized by the feedback they produce, not by how thin they are. If a reaction would not change what gets built next, the slice is too small and should be merged with the next one.
- Do not split a milestone only to make it smaller.
- No milestone may depend on something that arrives in a later milestone. Flag any conflict, such as a feature that needs auth before any milestone introduces it.
- Foundation, pipes, and wiring are added only when a milestone needs them. Branding starts minimal and deepens as milestones ship.
- Group features by problem domain. A milestone covers one or more domains, and later milestones harden them from there. The last milestone is where feature coverage is complete; flag any feature that does not belong to a domain.
- The roadmap is an open-ended design document with no fixed template and no status tracking. Progress is shown by the prds mapped to each milestone.
- Milestones describe outcomes, not tasks. Tasks and acceptance criteria belong to prd.
- Keep questions high-level; defer edge cases and implementation detail to prd and implement-prd.
- Do not ask about timelines, estimates, team size, budget, or other project management topics.
- Never invent answers silently; record every default as an assumption.
- Keep the document concise and easy to update.
