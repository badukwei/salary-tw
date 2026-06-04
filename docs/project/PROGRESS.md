# Progress

## Project Setup

- [x] Design spec written: `docs/superpowers/specs/2026-05-22-salary-tw-design.md`
- [x] Currency field added to spec
- [x] Git repository initialized

## Project Roadmap

- [x] Step 1: Project scaffold
- [x] Task 1: initialize `backend/` with NestJS-aligned scaffold
- [x] Task 2: initialize `frontend/` with Vite React TS-aligned scaffold
- [x] Task 3: set up root `pnpm` workspace for `frontend/` and `backend/`
- [x] Task 4: install baseline frontend and backend dependencies to match the `spots-list` skeleton
- [x] Task 5: add env examples and local dev defaults
- [x] Task 6: align repo structure and startup flow with the `spots-list` reference workflow
- [x] Task 7: verify both apps boot successfully
- Note: manual local verification completed on 2026-05-26. Backend started on `127.0.0.1:3001` and returned expected `404` on `/`; frontend started on Vite dev server. Vite reported a Node version warning (`20.18.3`, recommended `20.19+`), but the dev server still booted.

- [x] Step 2: Backend data model and DB foundation
- [x] Task 1: define full first-version `salary_entries` schema
- [x] Task 2: add PostgreSQL enums, lifecycle fields, normalized lookup fields, and DB indexes
- [x] Task 3: set up Drizzle config and `DbModule`
- [x] Task 4: add normalization helpers
- [x] Task 5: add shared pagination/query DTOs
- [x] Task 6: push schema to Supabase and verify tables/enums/indexes exist
- Note: backend typecheck passed in the sandbox. Supabase verification completed manually on 2026-05-27, including successful schema deployment and successful insert/read validation against `salary_entries`.

- [ ] Step 3: Salary entry submission API
- [x] Task 1: define full first-version submission DTO and validation rules
- [x] Task 2: implement create service flow with normalization and `null` handling for optional fields
- [x] Task 3: expose POST submission endpoint with sanitized success/error responses
- [x] Task 4: add service/controller tests
- [x] Task 5: verify persistence behavior against schema constraints
- Note: Step 3 Task 1 discussion settled on matching strict DTO and DB constraints. Current limits include non-blank bounded strings, one-decimal bounded experience/hour/month values, non-negative bounded money fields, optional 1-5 rating fields, and safe timestamp ordering. Supabase schema push was completed manually on 2026-05-27 after adding these constraints.
- Note: Step 3 Task 2 discussion settled on service-level normalization for both searchable required strings and optional display strings. Missing optional fields are inserted as explicit `null`; persistence failures return a generic server error; public responses exclude `normalized_*` lookup fields.
- Note: Step 3 Task 3 discussion settled on a thin `POST /salary-entries` controller that delegates validated DTOs to `SalaryEntriesService`, with feature wiring through `SalaryEntriesModule` imported by `AppModule`.
- Note: Step 3 local verification passed on 2026-06-04: DTO, normalization, service, and controller focused Jest suites passed; backend typecheck passed; Step 3 touched files passed Prettier. Supabase persistence smoke test passed manually on 2026-06-04 using `pnpm run verify:salary-entry-persistence` from `backend/`: valid insert returned an id, normalized/display values persisted, blank company name was rejected, too-precise years-at-company was rejected, out-of-range stress level was rejected, and the transaction rolled back without keeping verification rows.

- [ ] Step 4: Salary share form UI
- [ ] Task 1: define frontend form schema and types
- [ ] Task 2: build form layout and field groups
- [ ] Task 3: wire required and optional fields
- [ ] Task 4: add client-side validation and messages
- [ ] Task 5: handle submit success and error states

- [ ] Step 5: Browse list and filters
- [ ] Task 1: build browse page shell
- [ ] Task 2: define salary entry card summary fields
- [ ] Task 3: build filter panel
- [ ] Task 4: connect list query API integration
- [ ] Task 5: add pagination and query-state handling

- [ ] Step 6: Summary stats
- [ ] Task 1: define summary metrics contract
- [ ] Task 2: implement backend summary query
- [ ] Task 3: expose summary stats endpoint
- [ ] Task 4: build summary stats component
- [ ] Task 5: render stats on browse page

- [ ] Step 7: Autocomplete suggestions
- [ ] Task 1: define suggestion API contract
- [ ] Task 2: implement company/title/job-level/location suggestion queries
- [ ] Task 3: cap suggestion results
- [ ] Task 4: build frontend autocomplete inputs
- [ ] Task 5: wire autocomplete into form and filters

- [ ] Step 8: Anti-abuse and Turnstile
- [ ] Task 1: add `helmet` and strict CORS
- [ ] Task 2: add route-aware throttling
- [ ] Task 3: add Turnstile verification
- [ ] Task 4: enforce query, pagination, and body-size limits
- [ ] Task 5: verify submission-path abuse protections and safe error behavior

- [ ] Step 9: Entry detail page
- [ ] Task 1: expose single-entry read endpoint
- [ ] Task 2: add frontend detail query hook
- [ ] Task 3: build detail page UI
- [ ] Task 4: link browse cards to detail route
- [ ] Task 5: verify detail page field coverage

- [ ] Step 10: End-to-end QA and docs
- [ ] Task 1: run local frontend and backend integration checks
- [ ] Task 2: add root README and dev setup docs
- [ ] Task 3: run backend tests and e2e checks
- [ ] Task 4: run frontend tests and production build
- [ ] Task 5: clean up progress and docs status

## Foundation Reference

Plan file: `docs/superpowers/plans/2026-05-22-salary-tw-v1.md`

- This plan is the umbrella V1 foundation reference.
- Do not execute it directly step-by-step without first discussing the matching roadmap step above.

## Process Rule

- This file should stay concise and track high-level progress only.
- Every new step must start by reviewing this file first.
- Every new step must explicitly invoke the relevant `Superpowers` skill first.
- Each step in this file must be discussed before any implementation starts.
- After discussing a step, update this file if the step scope, tasks, or status changed.
- A step in this file is a workflow checkpoint, not implicit permission to execute code immediately.
- Each step should get its own discussion, spec, and plan before implementation.
- Each completed step must go through AI review before the next step starts.
- Future features should usually get their own smaller spec and plan.

## Next Recommended Step

- [ ] Discuss Step 3: Salary entry submission API
