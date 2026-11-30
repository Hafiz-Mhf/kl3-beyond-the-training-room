# Exclude "Why KL3 Matters" (Page 3) — Short Design Doc

**Date:** 2026-11-30  
**Size:** Small change  
**Status:** Approved (2026-11-30)

## Intent & Why
Exclude Page 3 ("Why KL3 Matters", `SC03`) from the active KL3 guide per team/stakeholder direction, shortening the learner journey from 7 scenes to 6 (`SC01` → `SC02` → `SC04` → `SC05` → `SC06` → `SC07`) while keeping Page 3 dormant in the codebase in case the team restores it later.

## Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Remove Page 3 from the active user flow so `The Learning Journey` (`SC02`) continues directly to `Learning in Action` (`SC04`), and `Back` from `SC04` returns directly to `SC02`.
  - Keep a one-line plain-language "Kirkpatrick Level 3 (KL3)" definition in Page 2 (`The Learning Journey`) in ENG and BM so first-time readers know what KL3 means before seeing it in `Learning in Action`.
  - Update the Metro Rail progress bar and **MRANTI Express** train dynamically for 6 stations (`Step X of 6`, centered nodes, aligned rail track and train stops).
  - Keep `SC03Bridge.tsx`, its `i18n.ts` strings, reducer action/guard, and `'connect'` SFX cleanly preserved in source so restoring Page 3 later is a one-line flag flip, while not loading or prefetching `SC03` in the active runtime.
- **Non-Goals:**
  - Deleting `SC03Bridge.tsx` or renumbering `SC04`–`SC07` internal IDs/filenames.
  - Changing official Jotform questions, simulated email copy, supervisor workflow, audio tracks, or visual theme.
- **Anti-Goals:**
  - Broken rail/train alignment (leaving hardcoded `grid-cols-7` or `7.14%` inset).
  - Crashing or landing on a blank screen when an existing browser tab has `'SC03'` saved in `sessionStorage`.
  - Shipping `SC03Bridge` in the active idle prefetch or initial bundle when excluded.

## Constraints
- Preserve zero-backend, fictional-data, bilingual `ENG | BM`, WCAG 2.2 AA, reduced-motion, and `0px` horizontal overflow guarantees across `320px`–`1920px`.
- Update active root docs (`storyboard.md`, `content.md`, `workflow.md`, `AGENTS.md`, `README.md`, `current-context.md`, `decision-log.md`) and unit + Playwright E2E tests to match the 6-scene active flow.

## Approaches Considered
1. **Single-flag active scene registry (Picked):** Keep `SC03Bridge.tsx`, its copy, reducer guard, and `'connect'` SFX intact, controlled by a single `INCLUDE_WHY_KL3_SCENE = false` flag in `src/content/scenes.ts` that exports `ACTIVE_SCENES` with computed `stepNumber` (`1..6`). Derive `SCENE_ORDER`, `VALID_SCENES`, dynamic `ProgressBar` / `MetroTrain` grid and `50 / N`% rail inset math, and `App.tsx` lazy-load/prefetch from that registry.  
   *Tradeoff:* Restoring Page 3 is a one-line flag change with zero rail math or file renames, and TypeScript keeps `SC03` linted/typed; internal IDs retain a gap (`SC02` → `SC04`) while users see steps `1`–`6`.
2. **Full deletion + renumber (`SC01`–`SC06`), archive via Git tag:** Tag the 7-scene commit, delete `SC03Bridge.tsx` and its state/copy/SFX, and renumber `SC04`–`SC07` to `SC03`–`SC06`.  
   *Tradeoff:* Zero dormant code and contiguous internal IDs, but restoring Page 3 later requires re-renumbering ~20 files across code, tests, and docs.

**Why Approach 1:** Owner explicitly requested keeping Page 3 in case the team wants it back; Approach 1 makes re-enabling trivial and bug-free without keeping Page 3 in the live flow or runtime prefetch.

## Owner Decisions
- Exclude Page 3 ("Why KL3 Matters") from the active experience.
- Keep Page 3 dormant in the codebase for easy restoration.
- Fold a one-line "Kirkpatrick Level 3 (KL3)" definition into Page 2 (`The Learning Journey`):
  - **EN (`sc02.subtitle`):** `"Kirkpatrick Level 3 (KL3) checks how you apply training on the job — start right after your course across the 3-month window before your KL3 email arrives."`
  - **BM (`sc02.subtitle`):** `"Kirkpatrick Tahap 3 (KL3) melihat bagaimana anda amalkan ilmu latihan di tempat kerja — mula serta-merta sepanjang tempoh 3 bulan sebelum e-mel KL3 anda tiba."`

## Left to the Builder (Implementation Plan Details)
- Exact symbol names (`INCLUDE_WHY_KL3_SCENE`, `ACTIVE_SCENES`, helper for `50 / totalStations` rail inset) and whether `ALL_SCENES` stays as the full catalog or aliases `ACTIVE_SCENES` for consumer ergonomics.
- Clean `sessionStorage` handling for stale `'SC03'` values (remapping inactive scene IDs cleanly to `'SC02'` or bumping storage key to `v4`, keeping unit test coverage for stale-scene recovery).
- Updating Vitest unit tests (`experienceReducer`, `fictionalFixture`, `sc01AndSc03`, `sc06EmployeeSim`, `sceneShell`) and Playwright E2E specs (`poc.spec.ts`, `qa-audit.spec.ts`) for the 6-scene journey while optionally retaining a focused unit test for `SC03Bridge` / stale-storage fallback.
- Running full verification (`typecheck`, `lint`, `test`, `build`, `test:e2e`) and updating `current-context.md` and `decision-log.md`.
