---
name: code-conventions
description: Project scaffolding and coding conventions for frontend apps, backend services, full-stack projects, and libraries or CLIs. Covers folder structure for a new project, no code comments, where models, business logic, and tests live, upgrading added packages to the latest version, and never reading or writing .env files. Use when scaffolding or structuring a project, writing or changing code, adding a package, or touching configuration or secrets.
---

# Code Conventions

## Overview

Scaffold projects with a consistent folder structure for their type, and apply the coding rules to all code written or changed. Stay tool-agnostic: describe what belongs where, and let the stack's own tools and naming conventions fill in the rest.

## Scaffolding

1. Identify the project type: frontend app, backend service, full-stack, or library or CLI. Ask the user if it is unclear.
2. If the project already has a structure, follow it. Do not restructure an existing project.
3. Otherwise create the structure below for the type, creating only the folders the project needs now.
4. Scaffold every folder flat, with no subfolders. Subfolders are allowed later as the project grows.

### Backend service

- `controllers`: entry points, such as routes or handlers. Thin, calling services and holding no business logic.
- `services`: business logic.
- `clients`: service clients for external services.
- `providers`: data providers for data access.
- `migrations`: generated database migrations, created when the project needs them.
- `models`: data shapes.
- `context`: request and application context.
- `utilities`: small generic helpers.
- `tests`: all tests.

### Frontend app

- `app`: app entry, providers, and routing setup.
- `views`: page-level screens.
- `layouts`: shared page shells.
- `features`: feature modules, grouped by problem domain.
- `components`: app-specific components.
- `ui`: generic base primitives.
- `hooks`: reusable UI logic.
- `context`: shared state providers.
- `models`: data shapes the app works with.
- `types`: shared type definitions.
- `services`: business logic and external access, never inside UI code.
- `utils`: small generic helpers.
- `tests`: all tests, including UI tests.
- Create observability, pwa, and fonts folders only when the project needs them.

### Full-stack

- Keep the frontend and backend as separate top-level folders, each following its own structure above.
- Add a shared folder for models only when both sides use them.

### Library or CLI

- `models`: data shapes.
- `services`: the core logic.
- Public interface, such as exported functions or CLI commands: thin, calling services.
- `tests`: all tests.

## Rules

- No comments: never add comments to code.
- Separation of concerns: put models in the existing models folder, business logic in the existing services folder, and tests in the existing tests folder. Tests are never inline with source code. If the matching folder does not exist, ask the user before creating one.
- Package upgrades: after adding a package, upgrade it to the latest version with the stack's built-in tools.
- Secrets: never read or write `.env` files, through any tool or command. Doing so is a security violation and would force the user to rotate their secrets.
