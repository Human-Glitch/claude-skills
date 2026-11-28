<div align="center">

<img src="assets/logo.png" alt="Two Bit Foundry" width="120">

# ai-engineering-skills

**Engineering skills for AI coding agents, from planning to delivery.**

[![CI](https://github.com/TwoBitFoundry/ai-engineering-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/TwoBitFoundry/ai-engineering-skills/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/TwoBitFoundry/ai-engineering-skills)](https://github.com/TwoBitFoundry/ai-engineering-skills/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Install](#install) · [Skills](#skills) · [Publishing](#publishing)

</div>

## Install

**Claude**

```text
/plugin marketplace add TwoBitFoundry/ai-engineering-skills
/plugin install ai-engineering-skills@two-bit-foundry
```

**OpenAI**

Install `ai-engineering-skills` from the plugin directory in ChatGPT or Codex once it is listed.

**Manual**

Copy a skill folder, such as `skills/development/tdd`, into your agent's skills folder, such as `~/.agents/skills/`.

## Skills

Skills are grouped by purpose and listed alphabetically within each group.

### Best practices

| Skill | Purpose |
|---|---|
| [auth](skills/best-practices/auth) | JWT bearer authentication, authorization, and frontend credential storage |
| [code-conventions](skills/best-practices/code-conventions) | Project scaffolding by type, plus coding rules for comments, folders, packages, and .env |
| [code-first-migrations](skills/best-practices/code-first-migrations) | Models as the schema source, with forward-only migrations |
| [code-principles](skills/best-practices/code-principles) | KISS, YAGNI, separation of concerns, and inversion of control |
| [containerization-strategy](skills/best-practices/containerization-strategy) | Docker Compose local development and image security |
| [observability](skills/best-practices/observability) | OpenTelemetry logging, metrics, tracing, and health checks |
| [scaling-strategy](skills/best-practices/scaling-strategy) | What to scale and when, scoped by level |
| [security](skills/best-practices/security) | Input validation, safe data access, and secret scanning |
| [test-strategy](skills/best-practices/test-strategy) | Boundary-only testing policy with given/when/then test names |

### Planning

| Skill | Purpose |
|---|---|
| [prd](skills/planning/prd) | Break a plan or roadmap milestone into phase PRDs in `docs/` |
| [product-roadmap](skills/planning/product-roadmap) | Guided roadmap planning by lifecycle milestone, from proof of concept to production |

### Development

| Skill | Purpose |
|---|---|
| [debugging](skills/development/debugging) | Reproduce, isolate the root cause, and fix with tdd |
| [evaluator](skills/development/evaluator) | Independent read-only phase evaluation, run by implement before each commit |
| [implement](skills/development/implement) | Implement plan phases using tdd with one commit per phase |
| [refactor](skills/development/refactor) | Behavior-preserving restructuring in small green steps, one commit per refactor |
| [tdd](skills/development/tdd) | Red-green-refactor cycles over small slices, following test-strategy |

### Delivery

| Skill | Purpose |
|---|---|
| [cicd](skills/delivery/cicd) | GitHub Actions pipeline stages, deploy, and release |
| [quality-gates](skills/delivery/quality-gates) | Pre-commit hook that applies lint and runs related tests |

> [!NOTE]
> The plugin ships no standalone agent definitions, so the same package works on Claude and OpenAI. The independent evaluator is the `evaluator` skill, which `implement` runs once per phase before the commit.

## Publishing

| Target | Steps |
|---|---|
| Claude | Run `claude plugin validate . --strict`, then submit at [claude.ai/directory/manage](https://claude.ai/directory/manage). |
| OpenAI | Run `bun run build:openai` to build `dist/ai-engineering-skills-openai.zip` with skills flattened, then upload it as a Skills only plugin at [platform.openai.com/plugins](https://platform.openai.com/plugins). |

Run the tests with `bun run test` and the typecheck with `bun run typecheck`.

## License

[MIT](LICENSE) © TwoBitFoundry. See the [privacy policy](PRIVACY.md).
