# Decisions

## Workflow Decisions

### 2026-05-26: Progress Step Is The Discussion Unit

Rule:

- Each step in `docs/project/PROGRESS.md` must be discussed independently before implementation.
- A progress step is not the same thing as a task inside a large implementation plan.
- Do not jump from "next step" directly into code execution.
- Each new step must begin by re-reading `docs/project/PROGRESS.md`.
- After the step discussion, update `docs/project/PROGRESS.md` before moving into spec/plan or implementation.
- Each step must explicitly invoke the relevant `Superpowers` skill and follow that skill strictly.
- AI review is mandatory before advancing from one completed step to the next.

Required sequence for each progress step:

1. Review the step and current task list in `docs/project/PROGRESS.md`
2. Invoke the relevant `Superpowers` skill
3. Discuss the step and clarify scope
4. Update `docs/project/PROGRESS.md` if the step needs adjustment
5. Write a step-specific spec
6. Write a step-specific plan
7. Implement after approval
8. Run AI review
9. Fix review findings before advancing

Why this rule exists:

- Prevents mixing project-level planning with feature-level execution
- Keeps work broken into reviewable units
- Matches the intended Superpowers workflow for this repo

Anti-pattern to avoid:

- Using a project bootstrap plan as the direct execution entry for all future work
- Referencing a `Superpowers` skill loosely without actually following it
