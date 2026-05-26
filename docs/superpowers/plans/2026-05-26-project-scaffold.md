# Project Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up the base Salary TW workspace with `pnpm`, a NestJS backend, a Vite React TypeScript frontend, baseline dependencies, and local startup scaffolding.

**Architecture:** Keep the repo split into `backend/` and `frontend/` like `spots-list`, but manage both packages through a root `pnpm` workspace. This step only establishes the development foundation and avoids feature work.

**Tech Stack:** pnpm workspace, NestJS, React, Vite, TypeScript, Tailwind CSS, React Query, React Router, React Hook Form, Zod, Drizzle ORM, postgres-js

---

## File Map

```text
salary-tw/
  AGENTS.md
  docs/
  pnpm-workspace.yaml
  backend/
    package.json
    .env.example
    src/
      app.module.ts
      main.ts
  frontend/
    package.json
    src/
      App.tsx
      main.tsx
      index.css
    tailwind.config.ts
    postcss.config.js
```

---

## Task 1: Create `pnpm` Workspace and App Scaffolds

**Files:**
- Create: `pnpm-workspace.yaml`
- Create: `backend/`
- Create: `frontend/`

- [ ] **Step 1: Create the root workspace file**

```yaml
# /Users/linwgpeter/dev/side-projects/salary-tw/pnpm-workspace.yaml
packages:
  - backend
  - frontend
```

- [ ] **Step 2: Scaffold the backend with NestJS**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm dlx @nestjs/cli new backend --package-manager pnpm --skip-git
```

Expected: `backend/` exists with default NestJS files.

- [ ] **Step 3: Scaffold the frontend with Vite React TS**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm create vite frontend --template react-ts
cd frontend
pnpm install
```

Expected: `frontend/` exists with default Vite React TypeScript files.

- [ ] **Step 4: Verify the workspace recognizes both packages**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm -r list --depth 0
```

Expected: output includes both `backend` and `frontend`.

- [ ] **Step 5: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add pnpm-workspace.yaml backend frontend
git commit -m "feat: scaffold pnpm workspace apps"
```

---

## Task 2: Add Baseline Backend Dependencies and Cleanup

**Files:**
- Modify: `backend/package.json`
- Create: `backend/.env.example`
- Modify: `backend/src/app.module.ts`

- [ ] **Step 1: Install baseline backend dependencies**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm --filter backend add drizzle-orm postgres dotenv class-validator class-transformer @nestjs/mapped-types @nestjs/throttler helmet
pnpm --filter backend add -D drizzle-kit
```

- [ ] **Step 2: Create backend environment example**

```dotenv
# /Users/linwgpeter/dev/side-projects/salary-tw/backend/.env.example
DATABASE_URL=postgresql://postgres:password@db.yourproject.supabase.co:5432/postgres
PORT=3001
FRONTEND_URL=http://localhost:5173
TURNSTILE_SECRET_KEY=your-turnstile-secret
```

- [ ] **Step 3: Remove default Nest boilerplate files**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
rm src/app.controller.ts src/app.controller.spec.ts src/app.service.ts
```

- [ ] **Step 4: Replace the default root module**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/app.module.ts
import { Module } from '@nestjs/common'

@Module({
  imports: [],
})
export class AppModule {}
```

- [ ] **Step 5: Verify the backend boots**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
pnpm start:dev
```

Expected: Nest boots without missing-module or scaffold import errors.

- [ ] **Step 6: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add backend
git commit -m "feat: add backend scaffold baseline"
```

---

## Task 3: Add Baseline Frontend Dependencies and Styling Setup

**Files:**
- Modify: `frontend/package.json`
- Create: `frontend/tailwind.config.ts`
- Create: `frontend/postcss.config.js`
- Modify: `frontend/src/index.css`
- Modify: `frontend/src/App.tsx`
- Modify: `frontend/src/main.tsx`

- [ ] **Step 1: Install baseline frontend dependencies**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm --filter frontend add axios @tanstack/react-query react-router-dom react-hook-form @hookform/resolvers zod
pnpm --filter frontend add -D tailwindcss postcss autoprefixer
pnpm --filter frontend exec tailwindcss init -p
```

- [ ] **Step 2: Replace the default app entry**

```tsx
// /Users/linwgpeter/dev/side-projects/salary-tw/frontend/src/App.tsx
export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Salary TW</p>
        <h1 className="mt-3 text-4xl font-semibold">Project scaffold ready</h1>
        <p className="mt-4 text-base text-slate-600">
          Frontend baseline is installed. Product UI will be added in later steps.
        </p>
      </div>
    </main>
  )
}
```

- [ ] **Step 3: Replace the frontend root with React Query setup**

```tsx
// /Users/linwgpeter/dev/side-projects/salary-tw/frontend/src/main.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>,
)
```

- [ ] **Step 4: Replace the default CSS with Tailwind entry**

```css
/* /Users/linwgpeter/dev/side-projects/salary-tw/frontend/src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color: #0f172a;
  background: #f8fafc;
  font-family: Inter, system-ui, sans-serif;
}

body {
  margin: 0;
  min-width: 320px;
}
```

- [ ] **Step 5: Verify the frontend boots**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/frontend
pnpm dev
```

Expected: Vite serves a simple scaffold page without build errors.

- [ ] **Step 6: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add frontend
git commit -m "feat: add frontend scaffold baseline"
```

---

## Task 4: Final Workspace Verification

**Files:**
- Modify: `docs/project/PROGRESS.md`

- [ ] **Step 1: Run workspace install from the root**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm install
```

Expected: both workspace packages install successfully from the root.

- [ ] **Step 2: Verify both apps using workspace-aware commands**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm --filter backend start:dev
pnpm --filter frontend dev
```

Expected:
- backend boots on port `3001`
- frontend serves on port `5173`

- [ ] **Step 3: Mark Step 1 complete in progress tracking**

Update:

```md
- [x] Step 1: Project scaffold
```

and check off the Step 1 tasks that were completed.

- [ ] **Step 4: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add docs/project/PROGRESS.md pnpm-lock.yaml
git commit -m "chore: complete project scaffold step"
```
