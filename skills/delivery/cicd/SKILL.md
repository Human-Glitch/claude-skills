---
name: cicd
description: Design and maintain GitHub Actions pipelines for pipeline stages (install, lint, typecheck, build, test, E2E, and smoke tests) and for deploy and release (promotion between environments, release, rollback). Use when creating or changing workflows in .github/workflows or planning how code moves from commit to production.
---

# CI/CD

## Overview

Build GitHub Actions workflows that check every change and move a single build through environments to release. Use the project's own commands for each stage, and follow test-strategy for what the test stage runs.

## Pipeline Stages

1. Trigger the checks on pull requests and on pushes to the default branch.
2. Run the stages in this order: install, lint, typecheck, build, test, then E2E and smoke tests against the built application.
3. Run independent jobs in parallel and order dependent jobs with `needs`. A failing stage fails the run.
4. Use the project's own commands. Do not reimplement what a project script already does.
5. Cache dependencies with the setup action's built-in caching.
6. Cancel superseded runs on the same pull request with `concurrency`.

## Deploy and Release

1. Deploy only after the checks pass, and only from the default branch or from a version tag.
2. Build the container image once, following containerization-strategy for the image. Tag it with the release version and publish it. Promote that same image through each environment.
3. Do not use GitHub environments. Choose the deploy target in the workflow itself and deploy to production only from a version tag.
4. Version releases with semantic versioning, tagged `vMajor.Minor.Fix`, such as `v1.2.3`. Increase Major for breaking changes, Minor for backward-compatible features, and Fix for bug fixes.
5. Trigger a release from a version tag.
6. Make rollback a manually dispatched workflow that redeploys a previous version. Rollback never reverts the database schema; migrations stay compatible with the previous version.

## Rules

- Set least-privilege `permissions` on every workflow.
- Pin third-party actions to a full commit SHA.
- Never put secrets in workflow files; use GitHub secrets.
- Never add comments to workflow files.
- Environment and secret setup are out of scope for this skill.
