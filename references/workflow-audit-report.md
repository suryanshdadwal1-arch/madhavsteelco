# Workflow Audit Report

Date: 2026-06-06

## Scope

This audit checked the current project workflow and instruction setup only. No pages were created, no website code was edited, no rebuild was run, and no approved copy was changed.

## Workflow / Control File Status

| File | Status | Notes |
| --- | --- | --- |
| `AGENTS.md` | Missing | No root project instruction file exists. |
| `references/madhav-build-milestones.md` | Exists | Marks M0 through M10 complete, ending with Final QA. |
| `references/pdf-content-map.md` | Exists | Source content map for the PDF-derived page copy and structure. |
| `references/content-coverage-checklist.md` | Exists | Home page coverage checklist exists. |
| `references/final-qa-report.md` | Exists | Final QA report exists and marks the site presentation-ready. |
| `references/asset-inventory.md` | Missing | No dedicated asset inventory file exists. |
| `references/svg-style-guide.md` | Missing | No SVG style guide file exists. |
| `references/asset-generation-plan.md` | Missing | No dedicated asset generation plan exists. |
| `references/missing-assets-needed.md` | Missing | No dedicated missing-assets tracker exists. |
| `data/assets.ts` | Missing | No central asset registry module exists. |

## AGENTS.md Assessment

`AGENTS.md` does not exist at the project root, so it cannot currently contain the correct project rules.

The project rules appear to be spread across reference reports and the current conversation history rather than enforced through a durable root instruction file. The most important durable rules that are not currently centralized in `AGENTS.md` include:

- Do not create new pages unless explicitly requested.
- Do not rebuild approved work unnecessarily.
- Do not edit approved website copy unless explicitly requested.
- Treat `references/pdf-content-map.md` as the source of truth for PDF-derived content.
- Preserve the completed Home, About Us, and ESG page work unless a focused change is requested.
- Keep QA and workflow changes in `references/`.

## Custom Madhav Codex Skill Assessment

No custom Madhav/PDF website-building Codex skill was found.

Checked locations:

- Project root: no `AGENTS.md` or Madhav-specific `SKILL.md`.
- `G:\madhav steelco\.codex`: folder missing.
- `G:\madhav steelco\.agents`: folder missing.
- `C:\Users\surya\.codex\skills`: only generic/system skills were present, including `figma-implement-design`, `playwright`, and `screenshot`.

The only PDF-related skill references found were generic PDF examples inside existing system/user skills, not a Madhav-specific workflow skill.

## Is The Current Workflow Enough Without Another Skill?

Yes, for the current project state, the workflow is mostly enough without creating another custom skill.

The existing reference files already provide the core control trail:

- `references/pdf-content-map.md` preserves source content.
- `references/madhav-build-milestones.md` shows the build sequence and completion state.
- Page-specific gap, coverage, and verification reports exist for Home, About Us, and ESG.
- `references/final-qa-report.md` records build status, browser QA, remaining TODOs, and final readiness.

However, the workflow is weaker than it should be because the root `AGENTS.md` is missing. Without it, future Codex sessions may not automatically inherit the project's rules about not changing approved copy, not creating new pages, and using the PDF map/reference reports as the control source.

A custom skill is not necessary right now because this is a single project with a clear reference folder. A root `AGENTS.md` would be the lighter and more appropriate control mechanism.

## Missing Workflow Pieces

The main missing workflow/control pieces are:

- Root project instruction file: `AGENTS.md`.
- Asset workflow controls:
  - `references/asset-inventory.md`
  - `references/svg-style-guide.md`
  - `references/asset-generation-plan.md`
  - `references/missing-assets-needed.md`
  - `data/assets.ts`

These missing asset files matter because `references/final-qa-report.md` notes that final real imagery/assets are still not supplied and current visual panels are CSS-based industrial placeholders.

## Next Best Step

Create `AGENTS.md` as the next workflow step, not a new custom skill.

Recommended contents should centralize the project rules, including:

- Preserve approved page copy.
- Do not create new pages unless explicitly asked.
- Do not rebuild or redesign completed pages unless the task requires it.
- Use `references/pdf-content-map.md` and the page-specific audit/verification files as source controls.
- Keep reports in `references/`.
- Treat asset work as pending until asset-control files or real assets are supplied.

After `AGENTS.md`, the next useful workflow improvement would be creating the missing asset-control documents and `data/assets.ts`, but only if asset work is about to begin.
