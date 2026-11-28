<div align="center">

<img src="assets/logo.png" alt="Two Bit Foundry" width="120">

# ai-engineering-skills

**Engineering skills for AI coding agents, from planning to delivery.**

[![CI](https://github.com/TwoBitFoundry/ai-engineering-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/TwoBitFoundry/ai-engineering-skills/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/TwoBitFoundry/ai-engineering-skills)](https://github.com/TwoBitFoundry/ai-engineering-skills/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Install](#install) · [Skills](#skills) · [Versioning](#versioning) · [Publishing](#publishing)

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

## Versioning

This project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html) and releases itself from commit messages with [semantic-release](https://github.com/semantic-release/semantic-release). Installed Claude users only receive updates when the version changes, so every release matters.

Write commit messages and pull request titles as [Conventional Commits](https://www.conventionalcommits.org/). A workflow checks the pull request title.

| Prefix | Release | Use for |
|---|---|---|
| `fix:` | Patch | Wording fixes and clarifications that do not change behavior |
| `feat:` | Minor | A new skill or a new capability in an existing skill |
| `feat!:` or a `BREAKING CHANGE:` footer | Major | A removed or renamed skill, or a workflow change that breaks how a skill is used |
| `docs:`, `chore:`, `test:`, `ci:`, `refactor:` | None | Changes that do not need a release |

### How a release works

On every push to `main`, the release workflow works out the next version from the commits since the last release. When there is one, it:

1. Updates the version in `.claude-plugin/plugin.json` and `package.json`.
2. Builds the OpenAI package.
3. Commits the bump with `[skip ci]` and tags `v<version>`.
4. Publishes a GitHub release with `ai-engineering-skills-openai.zip` attached for upload to OpenAI.

The first release is `1.0.0`.

> [!IMPORTANT]
> The workflow pushes the version commit with the organization secret `SEMANTIC_RELEASE_TOKEN`, a fine-grained token with Contents read and write access to this repository. The token's owner must be allowed to bypass the review rule on `main`.

CI runs the tests, validates the Claude plugin, and builds the OpenAI zip on every pull request and push to `main`.

## Publishing

| Target | Steps |
|---|---|
| Claude | Run `claude plugin validate . --strict`, then submit at [claude.ai/directory/manage](https://claude.ai/directory/manage). |
| OpenAI | Run `bun run build:openai` to build `dist/ai-engineering-skills-openai.zip` with skills flattened, then upload it as a Skills only plugin at [platform.openai.com/plugins](https://platform.openai.com/plugins). |

Run the tests with `bun run test` and the typecheck with `bun run typecheck`.

## License

[MIT](LICENSE) © TwoBitFoundry. See the [privacy policy](PRIVACY.md).
