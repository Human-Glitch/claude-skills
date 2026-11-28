---
name: containerization-strategy
description: Docker strategy for running a project locally with Docker Compose and keeping container images secure. Use when adding or changing a Dockerfile or compose file, running an app and its dependencies in containers, or reviewing image security.
---

# Containerization Strategy

## Overview

Use Docker for local development and keep images secure. This skill covers local development only; deployed environments, image building, tagging, and publishing belong to cicd.

## Local Development

- Define the app and its dependencies, such as a database, cache, or queue, as services in one Docker Compose file at the project root.
- Include a reverse proxy, such as nginx, as a service in front of the app. It is the only service that publishes ports to the host.
- Pin every image to a specific version.
- Add a healthcheck to each dependency and make the app wait for it to be healthy.
- Use named volumes for data that must persist.
- Containers run the app locally. Tests never depend on them, per test-strategy.
- Apply migrations on startup with a one-off compose service that runs the stack's migration CLI. The app starts only after it finishes successfully.
- Pass non-secret configuration through the compose `environment` section.
- Assume defaults. Do not parameterize every value; expose a variable only when it must differ between environments or is a secret.

## SSL

- Terminate SSL at the reverse proxy.
- Obtain and renew certificates automatically through a certificate authority, and keep them in a named volume, never in an image.
- A certificate authority may be unable to issue certificates for localhost, so local development without a public domain may run over plain HTTP.

## Image Security

- Run the container as a non-root user.
- Pin the base image to a specific version.
- Use a minimal base image that has only what the app needs to run.
- Never bake secrets into an image, a build argument, or a compose file.
- Add a `.dockerignore` that excludes `.env` files, secrets, and version control data.
- Inject secrets at runtime through a secrets manager or a `.env` file that the engineer provides.
- Never run containers privileged or mount the Docker socket.

## Rules

- Never read or write `.env` files, including ones used for secret injection. The engineer creates and maintains them, and compose may reference them without opening them.
- Never run `docker compose down -v` or `docker compose down --volumes`. They delete the named volumes and the data in them.
- Never add comments to Dockerfiles or compose files.
