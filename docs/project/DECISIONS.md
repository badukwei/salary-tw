# Decisions

## Workflow Decisions

### 2026-05-26: Progress Step Is The Discussion Unit

Rule:

- Each step in `docs/project/PROGRESS.md` must be discussed independently before implementation.
- A progress step is not the same thing as a task inside a large implementation plan.
- Do not jump from "next step" directly into code execution.
- Each new step must begin by re-reading `docs/project/PROGRESS.md`.
- After the step discussion, update `docs/project/PROGRESS.md` before moving into spec/plan or implementation.

Required sequence for each progress step:

1. Review the step and current task list in `docs/project/PROGRESS.md`
2. Discuss the step and clarify scope
3. Update `docs/project/PROGRESS.md` if the step needs adjustment
4. Write a step-specific spec
5. Write a step-specific plan
6. Implement after approval

Why this rule exists:

- Prevents mixing project-level planning with feature-level execution
- Keeps work broken into reviewable units
- Matches the intended Superpowers workflow for this repo

Anti-pattern to avoid:

- Using a project bootstrap plan as the direct execution entry for all future work
