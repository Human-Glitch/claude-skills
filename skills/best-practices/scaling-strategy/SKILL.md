---
name: scaling-strategy
description: Scale applications with queue-triggered parallel workers, eventual consistency with a polled result cache, and managed database contexts and HTTP clients that prevent socket exhaustion, scoped to the application's level. Use when designing for load, adding background work, or reviewing connection handling.
---

# Scaling Strategy

## Overview

Keep a small baseline always on. Handle quick requests directly, and scale horizontally by moving slow and heavy work onto queue-triggered jobs that run in parallel, returning results through an eventually consistent cache that clients poll. Protect the database and external services from socket exhaustion with managed, scoped connections. The practices here are based on a public, enterprise-scale application. Apply the ones that fit the application's level and say which were left out and why.

## Choosing the scaling level

Use the level chosen for `auth` as the starting point, and confirm it with the user. The level reflects the audience, not the load, so measured or expected load can raise any scaling practice above its level. Load never lowers the baseline.

The baseline is always on and needs no measurement:

| Baseline practice | Level 0: Local | Level 1: Internal | Level 2: Public | Level 3: Enterprise |
|---|---|---|---|---|
| Managed, scoped database contexts and HTTP clients | Yes | Yes | Yes | Yes |
| Indexing with reasonable defaults | Yes | Yes | Yes | Yes |
| Timeouts on external calls | Yes | Yes | Yes | Yes |
| Stateless application | No | Yes | Yes | Yes |
| Result cache with polling, when queued work exists | No | Yes | Yes | Yes |
| Connection budget | No | No | Yes | Yes |

Everything else is added only for a measured or expected need, and the level sets how readily it applies:

| Scaling practice | Level 0: Local | Level 1: Internal | Level 2: Public | Level 3: Enterprise |
|---|---|---|---|---|
| Queue-triggered parallel workers | No | For slow work | For slow and heavy work | For slow and heavy work |
| Read replicas and partitioning | No | No | No | Where measured |

Level 0 needs only the baseline that applies to it.

## Stack and threading

- Choose stacks with first-class asynchronous and parallel execution. Never block a request thread on external calls or long work.
- Make asynchronous any call that reaches outside the application and any work that must run in parallel. Other work does not need to be asynchronous.
- Run long-running tasks off the main thread, on queue-triggered workers or the stack's background execution.
- Keep the main thread for handling requests only.

## Standard requests

- Handle a quick request directly and return its response in the same request, with no queue, cache, or polling.
- Pull live data from the endpoint by default.
- Caching endpoint results is optional. Cache one only for a measured need, and follow `security` for what may be cached.
- Always cache tokens from external services, and only for their expiry time. Refresh them when they expire.
- Store cached tokens in the shared cache, access-restricted and encrypted, never in instance memory, and treat them as secrets under `security`.
- The job result cache applies only to queued work.

## Parallel workers

- Scale horizontally with jobs triggered by a queue. Many jobs run in parallel and each is independent of the others.
- A request that triggers slow or heavy work validates its input, enqueues a job, and returns a job identifier immediately. It never waits for that work. Other requests are handled directly.
- Each job is idempotent, holds no shared in-memory state, and is safe to run in parallel and to retry.
- Bound retries, and route jobs that keep failing to a dead-letter queue.
- Run workers as serverless compute or instance-based workers behind the same queue and job contract:

| Choose | When |
|---|---|
| Serverless | Bursty or unpredictable load, short jobs, scale to zero |
| Instance-based | Steady load, long-running jobs, or a need for warm connections |

- Limit the concurrency of each worker and of the queue so downstream systems are not overwhelmed. Follow `observability` for job tracing and failure logging.

## Eventual consistency and polling

- The result cache is part of the baseline for all queued work at Level 1 and above. It is never optional.
- Treat results as eventually consistent. A job writes its result, or its failure, to a cache keyed by job identifier.
- Use a conventional cache key built from fixed parts, in the form service:tenant:resource:identifier, in lowercase, leaving out the tenant part only when the application is single-tenant. The key for a result is derived from the job identifier, so writers and pollers never search for or guess a key.
- Define the key format once, in one place in the code, and build every key through it.
- Clients poll for the result by job identifier. The polling response reports pending, complete, or failed.
- The polling endpoint reads only from the cache and never queries the database or runs work.
- Every cache entry expires by default, using the framework's default expiry. Change it only when the user asks. Poll with backoff.
- Fetch results within a window of 10 seconds by default. Change it only when the user asks. When the window passes without a result, degrade safely instead of failing or hanging: return a clear message that the work is still processing and how to check again, or show the last known result marked as stale.
- The job keeps running after the window passes. Follow `security` for what a degraded response may reveal.
- Follow `auth` for who may poll a result and `security` for what may be cached.

## Connections and socket exhaustion

- Never create database contexts or HTTP clients by hand for each call. Use the framework's managed lifetimes.
- Scope each database context to a single request or job, and release it promptly. Do not share one across parallel work.
- Create HTTP clients through the framework's managed factory or a shared pooled client so sockets and connections are reused.
- Write to queues on demand. Send each message through the queue's managed client and release the connection afterward, rather than holding an open connection per instance or per request.
- Set a timeout of 30 seconds by default on every external call. Change it only when the user asks.
- Keep a connection budget: instances times concurrency per instance, times connections per instance, must stay under the database's connection limit.
- With serverless workers, cap concurrency or use a pooling layer, because many parallel instances can exhaust database connections quickly.

## Multitenancy

Apply when the application serves more than one tenant.

- Carry the tenant identifier on every job, cache key, and database context, and set it from the authenticated token, never from client input.
- Never let work, cached results, or queries cross tenants. A missing tenant identifier is an error, not a default.
- Prevent noisy neighbors. Limit queue concurrency, rate, and connections per tenant, and keep one tenant's backlog from starving the others.
- Lead composite indexes with the tenant identifier.
- Follow `auth` for tenant-scoped authorization.

## Data

- Always index with reasonable defaults: foreign keys and the columns the application filters, joins, or sorts on. Add them with the model, not after a slowdown, and apply index changes through `code-first-migrations`.
- Fix inefficient queries before adding replicas.
- Add read replicas only after queries are fixed, and partition data only after that.
- Keep all schema changes compatible with the previous app version.

## Workflow

1. Take the level from `auth`, and identify the slow and heavy paths.
2. Measure the load using the metrics from `observability`, or estimate it for a new application.
3. Classify each request as standard or slow and heavy. Apply the baseline. Then move slow and heavy work off the main thread onto queue-triggered jobs, with results returned through the polled cache within the default window, and a safe degraded response when the window passes.
4. Confirm connections are managed and scoped, and check the connection budget.
5. Re-measure, and stop when the need is met.

## Rules

- The baseline is always on. Add any scaling beyond it only for a measured or expected need.
- Prefer the framework's and platform's built-in capabilities over custom implementations.
- Follow `code-principles` and keep the simplest design that meets the load.
- Apply the multitenancy rules whenever the application serves more than one tenant.
- Follow `code-conventions` for where scaling code lives.
- Add no comments.
