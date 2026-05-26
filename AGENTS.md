# AGENTS.md

## Required Reading

Before doing implementation work in this repository, read:

- `docs/project/PROGRESS.md`
- `docs/superpowers/specs/`
- `docs/superpowers/plans/`

Start with the latest spec and plan that match the current task.

## Project

Salary TW — an anonymous public salary-sharing site for people in Taiwan.

Core product shape:

- Public browse page with filters, summary stats, and result cards
- Anonymous salary submission page
- Salary entry detail page

Reference project:

- `/Users/linwgpeter/dev/side-projects/spots-list`

The engineering style, folder boundaries, and workflow should stay similar where practical, but this repository should use Codex-facing project docs rather than `.claude/`.

## Workflow

- Every meaningful feature should go through:
  1. design spec
  2. implementation plan
  3. implementation
- `docs/project/PROGRESS.md` is the source of truth for high-level project steps
- Each step in `docs/project/PROGRESS.md` is a discussion unit
- Each new step must start by reading the current `docs/project/PROGRESS.md`
- Each step must explicitly invoke and follow the relevant `Superpowers` skill workflow
- Never start implementing a progress step directly just because a larger project-level plan exists
- For each progress step:
  1. review the step and its task list in `docs/project/PROGRESS.md`
  2. invoke the appropriate `Superpowers` skill and follow it strictly
  3. discuss that step independently and clarify implementation details
  4. update `docs/project/PROGRESS.md` if the step scope or task list changes
  5. write a step-specific spec
  6. write a step-specific plan
  7. implement only after approval
  8. run AI review before moving to the next step
- Specs live in `docs/superpowers/specs/`
- Plans live in `docs/superpowers/plans/`
- High-level project status lives in `docs/project/PROGRESS.md`

## Current Foundation Documents

- Design spec: `docs/superpowers/specs/2026-05-22-salary-tw-design.md`
- V1 foundation plan: `docs/superpowers/plans/2026-05-22-salary-tw-v1.md`

## Notes

- The V1 foundation plan is a project bootstrap plan, not the expected size for every later feature.
- After the foundation is in place, future features should usually get smaller feature-specific specs and plans.
- Do not treat a project-level foundation plan as permission to skip step-level brainstorming.
- Do not simplify, skip, or approximate a `Superpowers` skill workflow. Invoke it and follow it.
