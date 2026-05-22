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
- Specs live in `docs/superpowers/specs/`
- Plans live in `docs/superpowers/plans/`
- High-level project status lives in `docs/project/PROGRESS.md`

## Current Foundation Documents

- Design spec: `docs/superpowers/specs/2026-05-22-salary-tw-design.md`
- V1 foundation plan: `docs/superpowers/plans/2026-05-22-salary-tw-v1.md`

## Notes

- The V1 foundation plan is a project bootstrap plan, not the expected size for every later feature.
- After the foundation is in place, future features should usually get smaller feature-specific specs and plans.
