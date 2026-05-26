Date: 2026-05-26

# Step 1 - Project Scaffold Design

## Overview

This step creates the base development scaffold for Salary TW.

It establishes:

- a root `pnpm` workspace
- a NestJS backend in `backend/`
- a Vite React TypeScript frontend in `frontend/`
- baseline dependencies aligned with the `spots-list` project
- local environment examples and startup defaults

This step does not include product features, database schema design, API implementation, or UI feature work.

## Goals

- Create a monorepo-style workspace using `pnpm`
- Keep the frontend/backend split consistent with `spots-list`
- Preinstall the shared baseline dependencies that later steps will rely on
- Ensure both apps can boot locally
- Keep the repo ready for step-by-step feature work

## Non-Goals

- Defining the `salary_entries` schema
- Building submission APIs
- Building browse UI
- Implementing Turnstile
- Writing production deployment files

## Architecture

```text
salary-tw/
  AGENTS.md
  docs/
  pnpm-workspace.yaml
  backend/
  frontend/
```

### Root

The root is responsible for workspace coordination only.

It should contain:

- `pnpm-workspace.yaml`
- existing project docs
- optional root-level helper scripts if needed later

No app logic should live at the root.

### Backend

`backend/` should use the NestJS scaffold and stay structurally close to `spots-list`.

This step installs the baseline backend stack only:

- `drizzle-orm`
- `postgres`
- `dotenv`
- `class-validator`
- `class-transformer`
- `@nestjs/mapped-types`
- `@nestjs/throttler`
- `helmet`

The backend should boot successfully after scaffold cleanup.

### Frontend

`frontend/` should use the Vite React TypeScript scaffold and stay structurally close to `spots-list`.

This step installs the baseline frontend stack only:

- `tailwindcss`
- `postcss`
- `autoprefixer`
- `@tanstack/react-query`
- `react-router-dom`
- `react-hook-form`
- `@hookform/resolvers`
- `zod`

The frontend should boot successfully after baseline setup.

## Package Management

This project uses `pnpm`, not `npm`.

The repository should be configured as a workspace with:

- root `pnpm-workspace.yaml`
- `frontend` and `backend` registered as workspace packages

This is the main intentional deviation from `spots-list`, which used `npm`.

## Environment Setup

This step should add local environment examples, at minimum for the backend.

Expected baseline values:

- `PORT=3001`
- `FRONTEND_URL=http://localhost:5173`
- placeholder DB and Turnstile values where needed later

The environment files in this step are scaffolding only; they are not expected to be production-ready.

## Completion Criteria

Step 1 is complete when all of the following are true:

- root `pnpm` workspace is configured
- `backend/` exists and boots
- `frontend/` exists and boots
- baseline dependencies are installed in both apps
- local `.env.example` scaffolding exists
- folder structure matches the intended long-term project layout

## Notes

- This step should stay narrow. If implementation starts touching schema, API routes, or feature UI, it has crossed into later steps.
- Future steps should build on this scaffold rather than reshaping it again.
