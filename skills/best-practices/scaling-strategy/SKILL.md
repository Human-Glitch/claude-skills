---
name: scaling-strategy
description: Scale applications with queue-triggered parallel workers, eventual consistency with a polled result cache, and managed database contexts and HTTP clients that prevent socket exhaustion, scoped to the application's level. Use when designing for load, adding background work, or reviewing connection handling.
---

# Scaling Strategy

## Overview

Scale horizontally by moving work onto queue-triggered jobs that run in parallel, and return results through an eventually consistent cache that clients poll. Protect the database and external services from socket exhaustion with managed, scoped connections. The practices here are based on a public, enterprise-scale application. Apply the ones that fit the application's level and say which were left out and why.

## Choosing the scaling level

Use the level chosen for `auth`, and confirm it with the user.

| Practice | Level 0: Local | Level 1: Internal | Level 2: Public | Level 3: Enterprise |
|---|---|---|---|---|
| Stateless application | No | Yes | Yes | Yes |
| Managed, scoped database contexts and HTTP clients | Yes | Yes | Yes | Yes |
| Queue-triggered parallel workers | No | For slow work | For slow and heavy work | Required |
| Result cache with polling and eventual consistency | No | Standard | Standard | Standard |
| Connection budget | No | No | Yes | Required |
| Indexing and efficient queries | If slow | Yes | Yes | Yes |
| Read replicas and partitioning | No | No | No | Where measured |

Level 0 needs no scaling work beyond managed connections.

## Stack and threading

- Choose stacks with first-class asynchronous and parallel execution. Never block a request thread on external calls or long work.
- Make asynchronous any call that reaches outside the application and any work that must run in parallel. Other work does not need to be asynchronous.
- Run long-running tasks off the main thread, on queue-triggered workers or the stack's background execution.
- Keep the main thread for handling requests only.

## Parallel workers

- Scale horizontally with jobs triggered by a queue. Many jobs run in parallel and each is independent of the others.
- A request validates its input, enqueues a job, and returns a job identifier immediately. It never waits for the work.
- Each job is idempotent, holds no shared in-memory state, and is safe to run in parallel and to retry.
- Bound retries, and route jobs that keep failing to a dead-letter queue.
- Run workers as serverless compute or instance-based workers behind the same queue and job contract:

| Choose | When |
|---|---|
| Serverless | Bursty or unpredictable load, short jobs, scale to zero |
| Instance-based | Steady load, long-running jobs, or a need for warm connections |

- Limit the concurrency of each worker and of the queue so downstream systems are not overwhelmed. Follow `observability` for job tracing and failure logging.

## Eventual consistency and polling

- The result cache is standard for all queued work at Level 1 and above. It is never optional.
- Treat results as eventually consistent. A job writes its result, or its failure, to a cache keyed by job identifier.
- Clients poll for the result by job identifier. The polling response reports pending, complete, or failed.
- The polling endpoint reads only from the cache and never queries the database or runs work.
- Give cache entries an expiry, and poll with backoff.
- Fetch results within a defined time window. When the window passes without a result, degrade safely instead of failing or hanging: return a clear message that the work is still processing and how to check again, or show the last known result marked as stale.
- A degraded response never exposes internal detail, as `security` requires, and the job keeps running.
- Never serve one user's cached result to another. Check authorization on every poll, as `auth` defines, and cache sensitive data only as `security` allows.

## Connections and socket exhaustion

- Never create database contexts or HTTP clients by hand for each call. Use the framework's managed lifetimes.
- Scope each database context to a single request or job, and release it promptly. Do not share one across parallel work.
- Create HTTP clients through the framework's managed factory or a shared pooled client so sockets and connections are reused.
- Set a timeout on every external call.
- Keep a connection budget: instances times concurrency per instance, times connections per instance, must stay under the database's connection limit.
- With serverless workers, cap concurrency or use a pooling layer, because many parallel instances can exhaust database connections quickly.

## Data

- Add indexes and fix inefficient queries first, applying index changes through `code-first-migrations`.
- Add read replicas only after queries and caching are exhausted, and partition data only after that.
- Keep all schema changes compatible with the previous app version.

## Workflow

1. Take the level from `auth`, and identify the slow and heavy paths.
2. Measure first, using the metrics from `observability`.
3. Move slow and heavy work off the main thread onto queue-triggered jobs, with results returned through the polled cache within a defined window, and a safe degraded response when the window passes.
4. Confirm connections are managed and scoped, and check the connection budget.
5. Re-measure, and stop when the need is met.

## Rules

- Do not scale without a measured or expected need.
- Prefer the framework's and platform's built-in capabilities over custom implementations.
- Follow `code-principles` and keep the simplest design that meets the load.
- Follow `code-conventions` for where scaling code lives.
- Add no comments.
