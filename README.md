<div align="center">

<img src="plugin/assets/logo.png" alt="Two Bit Foundry" width="120">

# ai-engineering-skills

**Engineering skills for AI coding agents, from planning to delivery.**

[![CI](https://github.com/TwoBitFoundry/ai-engineering-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/TwoBitFoundry/ai-engineering-skills/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/TwoBitFoundry/ai-engineering-skills)](https://github.com/TwoBitFoundry/ai-engineering-skills/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Philosophy](#philosophy) · [Install](#install) · [Workflow](#workflow) · [Skills](#skills) · [Repository layout](#repository-layout) · [Contributing](#contributing)

</div>

Skills are folders of instructions that an AI coding agent loads on demand, following the [Agent Skills](https://agentskills.io) format. This collection covers the whole engineering lifecycle: practices to follow, planning, development, and delivery. Each skill is a `SKILL.md` that your agent picks up when the task matches its description.

## Philosophy

Anyone with an idea should be able to build the kind of application their needs call for, without overcomplicating it from the start. This suite packages an engineering skillset as skills your agent follows, so a person with an idea does not need to master a discipline to get a good result.

- **Start simple.** Work begins at a proof of concept and grows through lifecycle milestones. KISS and YAGNI keep the design to what the current stage needs, and scaling is scoped by level.
- **Ideas become plans.** A roadmap and phased requirements settle what gets built before any code is written.
- **Practice over improvisation.** Test-first development, secure defaults, and observable systems are the default, not an afterthought.
- **Small, checked steps.** Each phase is built in small slices, evaluated independently, gated by lint and tests, and committed once.
- **Delivery is part of the job.** The same skills carry the work through the pipeline to release.

## Install

Install through one route per agent. Installing the same skills twice duplicates them.

<details>
<summary><strong>Claude</strong></summary>

```text
/plugin marketplace add TwoBitFoundry/ai-engineering-skills
/plugin install agentic-modus-operandi@two-bit-foundry
```

The plugin updates when a new version is released.

</details>

<details>
<summary><strong>OpenAI</strong></summary>

Install `agentic-modus-operandi` from the plugin directory in ChatGPT or Codex once it is listed.

</details>

<details>
<summary><strong>Any other agent</strong></summary>

Copy a skill folder, such as `plugin/skills/development/test-driven-development`, into your agent's skills folder, such as `~/.agents/skills/`. Update by copying the folder again.

</details>

## Workflow

The skills compose. Your agent checks for a matching skill before each task, and the skills hand off to each other.

### Planning

1. **[product-roadmap](plugin/skills/planning/product-roadmap)** scopes the product and organizes the work into lifecycle milestones.
2. **[prd](plugin/skills/planning/prd)** breaks a milestone into phases, each saved in `docs/`.

### Development

3. **[implement-prd](plugin/skills/development/implement-prd)** builds one phase at a time with **[test-driven-development](plugin/skills/development/test-driven-development)**.
4. **[evaluator](plugin/skills/development/evaluator)** checks the finished phase independently, read-only.
5. **[quality-gates](plugin/skills/delivery/quality-gates)** lints and runs the related tests, then the phase is committed with **[git-strategy](plugin/skills/best-practices/git-strategy)**.

**[debugging](plugin/skills/development/debugging)** and **[refactor](plugin/skills/development/refactor)** run on their own whenever a bug or a restructuring comes up.

### Delivery

6. **[pr-format](plugin/skills/delivery/pr-format)** titles and describes the pull request for the branch.
7. **[cicd](plugin/skills/delivery/cicd)** carries the commits through the pipeline to deploy and release.

The best practices skills apply throughout.

## Skills

Skills are grouped by purpose and listed alphabetically within each group.

### Best practices

| Skill | Purpose |
|---|---|
| [auth](plugin/skills/best-practices/auth) | JWT bearer authentication, authorization, and frontend credential storage |
| [code-conventions](plugin/skills/best-practices/code-conventions) | Project scaffolding by type, plus coding rules for comments, folders, packages, and .env |
| [code-first-migrations](plugin/skills/best-practices/code-first-migrations) | Models as the schema source, with forward-only migrations |
| [code-principles](plugin/skills/best-practices/code-principles) | KISS, YAGNI, separation of concerns, and inversion of control |
| [containerization-strategy](plugin/skills/best-practices/containerization-strategy) | Docker Compose local development and image security |
| [convention-over-configuration](plugin/skills/best-practices/convention-over-configuration) | Stack defaults and conventions first, with configuration only for deviations that a requirement demands |
| [git-strategy](plugin/skills/best-practices/git-strategy) | Branching off the latest main, conflict handling, and Conventional Commits |
| [observability](plugin/skills/best-practices/observability) | OpenTelemetry logging, metrics, tracing, and health checks |
| [scaling-strategy](plugin/skills/best-practices/scaling-strategy) | What to scale and when, scoped by level |
| [security](plugin/skills/best-practices/security) | Input validation, safe data access, and secret scanning |
| [test-strategy](plugin/skills/best-practices/test-strategy) | Boundary-only testing policy with given/when/then test names |

### Planning

| Skill | Purpose |
|---|---|
| [prd](plugin/skills/planning/prd) | Break a plan or roadmap milestone into phase PRDs in `docs/` |
| [product-roadmap](plugin/skills/planning/product-roadmap) | Guided roadmap planning by lifecycle milestone, from proof of concept to production |

### Development

| Skill | Purpose |
|---|---|
| [debugging](plugin/skills/development/debugging) | Reproduce, isolate the root cause, and fix with test-driven-development |
| [evaluator](plugin/skills/development/evaluator) | Independent read-only phase evaluation, run by implement-prd before each commit |
| [implement-prd](plugin/skills/development/implement-prd) | Implement plan phases using test-driven-development with one commit per phase |
| [refactor](plugin/skills/development/refactor) | Behavior-preserving restructuring in small green steps, one commit per refactor |
| [test-driven-development](plugin/skills/development/test-driven-development) | Red-green-refactor cycles over small slices, following test-strategy |

### Delivery

| Skill | Purpose |
|---|---|
| [cicd](plugin/skills/delivery/cicd) | GitHub Actions pipeline stages, deploy, and release |
| [pr-format](plugin/skills/delivery/pr-format) | Conventional Commits titles, a Summary, Changes, Expected behavior, and Notes description, and a squash title check |
| [quality-gates](plugin/skills/delivery/quality-gates) | Pre-commit hook that applies lint and runs related tests |

> [!NOTE]
> The plugin ships no standalone agent definitions, so the same package works on Claude and OpenAI. The independent evaluator is the `evaluator` skill, which `implement-prd` runs once per phase before the commit.

## Repository layout

| Path | Contents |
|---|---|
| [`plugin/`](plugin) | The published plugin: `skills/` (grouped into `best-practices`, `planning`, `development`, and `delivery`), `assets/`, and its manifest. Only this folder is submitted to plugin stores |
| [`.claude-plugin/`](.claude-plugin) | The marketplace manifest that points at `plugin/` |
| [`scripts/`](scripts) | The build that flattens the skills into the OpenAI package |
| [`tests/`](tests) | Tests for the build and the release configuration |

A skill is a folder with a `SKILL.md`. Only `name` and `description` are required in its frontmatter:

```markdown
---
name: my-skill
description: What the skill does and when the agent should use it.
---

# My Skill

Instructions the agent follows.
```

## Contributing

1. Fork the repository and create a branch.
2. Add or change a skill under the matching folder in `plugin/skills/`.
3. Run `bun run test` and `bun run typecheck`.
4. Open a pull request with a [Conventional Commits](https://www.conventionalcommits.org/) title, such as `feat: add a skill` or `fix: clarify a skill`. A check validates the title.

## License

[MIT](LICENSE) © TwoBitFoundry. See the [privacy policy](PRIVACY.md).
