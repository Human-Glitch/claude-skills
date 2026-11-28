---
name: code-first-migrations
description: Code-first database migrations where the models are the source of truth and migrations only move forward. Use when changing a data model, adding or altering database schema, or generating, reviewing, or applying a migration.
---

# Code-First Migrations

## Overview

The models are the source of truth for the database schema. Change the models, generate a migration from the change with the stack's own migration CLI, and apply it forward.

## Workflow

1. Change the model in the existing models folder.
2. Generate one migration for the change with the stack's migration CLI, named for what it does.
3. Review the generated migration. It must contain only the intended change. If it is missing a command the CLI cannot generate, edit the migration to add it before applying.
4. Apply the migration with the stack's migration CLI.
5. Run the CLI's check for pending model changes and confirm there are none.
6. Commit the model change and its migration together.

## Rules

- Never change the schema directly in the database; always change the models.
- Generate and apply migrations only through the stack's migration CLI. Never hand-write a migration file from scratch or apply one any other way.
- Edit a generated migration only to support commands the CLI does not generate automatically, and only before it is applied.
- Migrations are forward only. Do not write down or revert migrations.
- Never edit or delete a migration that has been committed or shared. Fix a mistake in one with a new migration.
- A migration applied only to the local database and never shared may be discarded by resetting the local database and regenerating it, but always ask the user first whether the reset is allowed. Never reset a shared database.
- Every migration must leave the previous app version working, so a rollback never needs the schema to go back.
- Destructive changes are never allowed: no dropping tables or columns and no deleting data. The only exceptions are changing indexes, and updating data types as long as the existing data allows it. If a model change would produce any other destructive change, stop and tell the user.
- Before a data type update or a unique index, check that the existing data allows it. If any value would not convert or would conflict, stop and tell the user. Run this check before starting any containers that apply migrations on startup.
- Preserve data on a rename. A generated drop and create pair for a rename must be edited into a rename command.
- Never add comments to migrations.
