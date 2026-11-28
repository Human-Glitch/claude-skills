# ai-engineering-skills

Engineering skills for AI coding agents, grouped by purpose.

## Planning

| Skill | Purpose |
|---|---|
| product-roadmap | Guided roadmap planning by lifecycle milestone, from proof of concept to production |
| prd | Break a plan or roadmap milestone into phase PRDs in `docs/` |

## Development

| Skill | Purpose |
|---|---|
| implement | Implement plan phases using tdd with one commit per phase |
| tdd | Red-green-refactor cycles over small slices, following test-strategy |
| debugging | Reproduce, isolate the root cause, and fix with tdd |
| refactor | Behavior-preserving restructuring in small green steps, one commit per refactor |
| reviewer | Independent read-only phase review, run by implement before each commit |

## Best practices

| Skill | Purpose |
|---|---|
| code-conventions | Project scaffolding by type, plus coding rules for comments, folders, packages, and .env |
| test-strategy | Boundary-only testing policy with given/when/then test names |
| containerization-strategy | Docker Compose local development and image security |
| code-first-migrations | Models as the schema source, with forward-only migrations |
| observability | OpenTelemetry logging, metrics, tracing, and health checks |
| code-principles | KISS, YAGNI, separation of concerns, and inversion of control |
| security | Input validation, safe data access, and secret scanning |
| scaling-strategy | What to scale and when, scoped by level |
| auth | JWT bearer authentication, authorization, and frontend credential storage |

## Delivery

| Skill | Purpose |
|---|---|
| cicd | GitHub Actions pipeline stages, deploy, and release |
| quality-gates | Pre-commit hook that applies lint and runs related tests |

## Install

Claude Code:

```bash
/plugin marketplace add TwoBitFoundry/ai-engineering-skills
/plugin install ai-engineering-skills@two-bit-foundry
```

Manual: copy a skill folder into `~/.agents/skills/`.

## Publishing

- Claude: `claude plugin validate . --strict`, then submit at https://claude.ai/directory/manage.
- OpenAI: `node scripts/build-openai.mjs` builds `dist/ai-engineering-skills-openai.zip` (skills flattened), then upload it as a Skills only plugin at https://platform.openai.com/plugins.
- Tests: `node --test tests/`.
