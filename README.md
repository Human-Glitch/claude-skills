# ai-engineering-skills

Engineering skills for AI coding agents, grouped by purpose.

## Best practices

| Skill | Purpose |
|---|---|
| auth | JWT bearer authentication, authorization, and frontend credential storage |
| code-conventions | Project scaffolding by type, plus coding rules for comments, folders, packages, and .env |
| code-first-migrations | Models as the schema source, with forward-only migrations |
| code-principles | KISS, YAGNI, separation of concerns, and inversion of control |
| containerization-strategy | Docker Compose local development and image security |
| observability | OpenTelemetry logging, metrics, tracing, and health checks |
| scaling-strategy | What to scale and when, scoped by level |
| security | Input validation, safe data access, and secret scanning |
| test-strategy | Boundary-only testing policy with given/when/then test names |

## Planning

| Skill | Purpose |
|---|---|
| prd | Break a plan or roadmap milestone into phase PRDs in `docs/` |
| product-roadmap | Guided roadmap planning by lifecycle milestone, from proof of concept to production |

## Development

| Skill | Purpose |
|---|---|
| debugging | Reproduce, isolate the root cause, and fix with tdd |
| evaluator | Independent read-only phase evaluation, run by implement before each commit |
| implement | Implement plan phases using tdd with one commit per phase |
| refactor | Behavior-preserving restructuring in small green steps, one commit per refactor |
| tdd | Red-green-refactor cycles over small slices, following test-strategy |

## Delivery

| Skill | Purpose |
|---|---|
| cicd | GitHub Actions pipeline stages, deploy, and release |
| quality-gates | Pre-commit hook that applies lint and runs related tests |

## Agents

This plugin ships no standalone agent definitions, so the same package works on Claude and OpenAI. The independent evaluator is the `evaluator` skill in Development, which `implement` runs once per phase before the commit.

## Install

Claude:

```text
/plugin marketplace add TwoBitFoundry/ai-engineering-skills
/plugin install ai-engineering-skills@two-bit-foundry
```

OpenAI: install `ai-engineering-skills` from the plugin directory in ChatGPT or Codex once it is listed.

Manual: copy a skill folder, such as `skills/development/tdd`, into your agent's skills folder, such as `~/.agents/skills/`.

## Versioning

This project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html) and releases itself from commit messages with [semantic-release](https://github.com/semantic-release/semantic-release). Installed Claude users only receive updates when the version changes, so every release matters.

Write commit messages and pull request titles as [Conventional Commits](https://www.conventionalcommits.org/). A workflow checks the pull request title.

- `fix:` bumps the patch version, for wording fixes and clarifications that do not change behavior.
- `feat:` bumps the minor version, for a new skill or a new capability in an existing skill.
- `feat!:` or a `BREAKING CHANGE:` footer bumps the major version, for a removed or renamed skill, or a workflow change that breaks how a skill is used.
- `docs:`, `chore:`, `test:`, `ci:`, and `refactor:` do not trigger a release.

On every push to `main`, the release workflow works out the next version from the commits since the last release. When there is one, it updates the version in `.claude-plugin/plugin.json` and `package.json`, builds the OpenAI package, commits the bump with `[skip ci]`, tags `v<version>`, and publishes a GitHub release with `ai-engineering-skills-openai.zip` attached for upload to OpenAI. The first release is `1.0.0`.

The workflow pushes the version commit with the organization secret `SEMANTIC_RELEASE_TOKEN`, a fine-grained token with Contents read and write access to this repository. The token's owner must be allowed to bypass the review rule on `main`.

CI runs the tests, validates the Claude plugin, and builds the OpenAI zip on every pull request and push to `main`.

## Publishing

- Claude: `claude plugin validate . --strict`, then submit at https://claude.ai/directory/manage.
- OpenAI: `bun run build:openai` builds `dist/ai-engineering-skills-openai.zip` (skills flattened), then upload it as a Skills only plugin at https://platform.openai.com/plugins.
- Tests: `bun run test`, and typecheck with `bun run typecheck`.
