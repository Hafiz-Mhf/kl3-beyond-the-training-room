# Exclude "Why KL3 Matters" (Page 3) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Exclude Page 3 ("Why KL3 Matters", `SC03`) from the active KL3 guide via a single config flag, derive 6-station Metro Rail/train alignment dynamically, and fold a one-line "Kirkpatrick Level 3 (KL3)" definition into Page 2 (`The Learning Journey`) in ENG and BM while keeping `SC03Bridge.tsx` dormant for easy restoration.

**Architecture:** `src/content/scenes.ts` becomes the single source of truth via `INCLUDE_WHY_KL3_SCENE = false` and `ACTIVE_SCENES` (re-indexed `stepNumber` `1..N`), plus a `getRailInsetPercent(stationCount)` helper (`50 / N`%). Reducer navigation (`experienceReducer.ts`), storage validation (`experienceStorage.ts`), `SceneShell`, `ProgressBar`, `MetroTrain`, and `App.tsx` all consume `ACTIVE_SCENES` / `INCLUDE_WHY_KL3_SCENE`, keeping `SC03Bridge.tsx`, its `i18n.ts` copy, reducer action, and `'connect'` SFX cleanly typed in source without loading or prefetching `SC03` in the active runtime.

**Tech Stack:** React 19, TypeScript (strict), Vite 8, Tailwind CSS 4, GSAP 3, Vitest + React Testing Library, Playwright + `@axe-core/playwright`.

**Spec:** `docs/superpowers/specs/2026-11-30-exclude-why-kl3-scene-design.md`

## Global Constraints

- Zero backend, zero outbound network requests, strictly fictional data (`DEMO001`), equal Yes/No treatment, bilingual `ENG | BM`, WCAG 2.2 AA (`0` `axe-core` violations), `prefers-reduced-motion`, and `0px` horizontal overflow across `320px`–`1920px`.
- Do not delete `src/scenes/SC03Bridge.tsx`, do not rename `SC04`–`SC07` filenames or `SceneId` literals, and do not remove `sc03` copy from `src/content/i18n.ts`, `INTERACT_BRIDGE` from `experienceReducer.ts`, or `'connect'` from `audioEngine.ts`.
- Do not bundle or idle-prefetch `SC03Bridge.tsx` into active runtime assets when `INCLUDE_WHY_KL3_SCENE` is `false`.
- Exact Page 2 (`sc02.subtitle`) copy:
  - **EN:** `"Kirkpatrick Level 3 (KL3) checks how you apply training on the job — start right after your course across the 3-month window before your KL3 email arrives."`
  - **BM:** `"Kirkpatrick Tahap 3 (KL3) melihat bagaimana anda amalkan ilmu latihan di tempat kerja — mula serta-merta sepanjang tempoh 3 bulan sebelum e-mel KL3 anda tiba."`
- Update active root governance docs (`storyboard.md`, `content.md`, `README.md`, `AGENTS.md`, `current-context.md`, `decision-log.md`) and run actual checks (`typecheck`, `lint`, `test`, `build`, `test:e2e`).

## Review Focus

1. **Stale `sessionStorage` with `sceneId: 'SC03'`:** A browser tab restored from the prior 7-scene build reloads with `'SC03'` stored — `loadExperienceState()` must remap inactive `'SC03'` to `'SC02'` while preserving `locale`, `audio`, and answers (pinned in Task 1).
2. **`Back` from `SC04` (`Learning in Action`) lands on `SC02`:** Pressing `Back` on `SC04` must transition directly to `SC02` without hitting dormant `SC03` or clearing `sc04SelectedArea`/`sc04ChallengeSolved` (pinned in Task 1 & Task 2).
3. **Dynamic 6-station Metro Rail & MRANTI Express alignment:** `ProgressBar` and `MetroTrain` must render 6 evenly spaced stations (`Step 1 of 6`..`Step 6 of 6`, `gridTemplateColumns: repeat(6, minmax(0, 1fr))`, rail inset `8.3333%`, `data-station` `1..6`) with no leftover `7`-station CSS (pinned in Task 2).
4. **Runtime exclusion of `SC03Bridge`:** Production `dist/` must not emit an `SC03Bridge` chunk when `INCLUDE_WHY_KL3_SCENE` is `false`, while dormant `SC03Bridge.tsx` still compiles and passes its focused unit test (pinned in Task 2 & Task 3).
5. **Bilingual KL3 definition on Page 2 without mobile overflow:** Both `ENG` and `BM` on `SC02` must surface `Kirkpatrick Level 3 (KL3)` / `Kirkpatrick Tahap 3 (KL3)` with `0px` horizontal overflow at `320px` and `390px` (pinned in Task 2 & Task 3).

---

### Task 1: Single-Flag Active Scene Registry, Reducer Flow & Storage Recovery

**Files:**
- Modify: `src/content/scenes.ts:1-61`
- Modify: `src/state/experienceReducer.ts:1-180`
- Modify: `src/state/experienceStorage.ts:1-130`
- Test: `tests/unit/experienceReducer.test.ts`
- Test: `tests/unit/fictionalFixture.test.ts`

**Interfaces:**
- Consumes: `SceneId` from `src/state/experienceTypes.ts`
- Produces (from `src/content/scenes.ts`):
  - `export const INCLUDE_WHY_KL3_SCENE = false;`
  - `export const ALL_SCENES: readonly SceneMeta[]` (full 7-scene catalog, unchanged IDs)
  - `export const ACTIVE_SCENES: readonly SceneMeta[]` (filtered by `INCLUDE_WHY_KL3_SCENE`, with sequential `stepNumber` `1..ACTIVE_SCENES.length`)
  - `export const ACTIVE_SCENE_IDS: readonly SceneId[]` (`ACTIVE_SCENES.map((s) => s.id)`)
  - `export function getRailInsetPercent(stationCount: number): string` (returns `${(50 / Math.max(1, stationCount)).toFixed(4)}%`)

- [ ] **Step 1: Write failing unit tests for 6-scene registry, `SC02 <-> SC04` transitions, and stale `'SC03'` storage recovery**

In `tests/unit/fictionalFixture.test.ts`:
- Assert `ACTIVE_SCENES.map((s) => s.id)` equals `['SC01', 'SC02', 'SC04', 'SC05', 'SC06', 'SC07']` and `ACTIVE_SCENES.map((s) => s.stepNumber)` equals `[1, 2, 3, 4, 5, 6]`.
- Assert `ALL_SCENES.map((s) => s.id)` still contains `'SC03'` (dormant catalog preserved) and `getRailInsetPercent(6)` equals `'8.3333%'`.

In `tests/unit/experienceReducer.test.ts`:
- Update progression test to assert `SC01 -> SC02 -> SC04 -> SC05` (`NEXT` from `SC02` lands directly on `SC04`, `BACK` from `SC04` returns to `SC02` preserving `sc04SelectedArea` and `sc04ChallengeSolved`).
- Add a test verifying `loadExperienceState()` remaps stale persisted `{ sceneId: 'SC03', locale: 'ms', q2Answer: 'yes' }` in `EXPERIENCE_STORAGE_KEY` to `sceneId: 'SC02'` while preserving `locale: 'ms'` and `q2Answer: 'yes'`.

- [ ] **Step 2: Run unit tests to verify they fail**

Run: `npx vitest run tests/unit/experienceReducer.test.ts tests/unit/fictionalFixture.test.ts`
Expected: FAIL (`ACTIVE_SCENES` / `getRailInsetPercent` not exported; `NEXT` from `SC02` returns `'SC03'`; stale `'SC03'` stays `'SC03'`).

- [ ] **Step 3: Implement active scene registry in `src/content/scenes.ts`**

Add `INCLUDE_WHY_KL3_SCENE = false`, derive `ACTIVE_SCENES` from `ALL_SCENES` (filtering out `'SC03'` when `INCLUDE_WHY_KL3_SCENE` is `false` and mapping `stepNumber: idx + 1`), export `ACTIVE_SCENE_IDS`, and export `getRailInsetPercent(stationCount: number): string` returning `${(50 / Math.max(1, stationCount)).toFixed(4)}%`.

- [ ] **Step 4: Wire `ACTIVE_SCENE_IDS` into `src/state/experienceReducer.ts` and `src/state/experienceStorage.ts`**

- In `src/state/experienceReducer.ts`: replace hardcoded `SCENE_ORDER` with `ACTIVE_SCENE_IDS` imported from `../content/scenes`. Keep `sc03BridgeConnected` and `INTERACT_BRIDGE` untouched so dormant `SC03Bridge.tsx` continues compiling cleanly.
- In `src/state/experienceStorage.ts`: replace hardcoded `VALID_SCENES` with `ACTIVE_SCENE_IDS` imported from `../content/scenes`. When resolving `parsed.sceneId`: if it is in `ACTIVE_SCENE_IDS`, keep it; else if `parsed.sceneId === 'SC03'`, remap to `'SC02'`; else fall back to `initialExperienceState.sceneId`.

- [ ] **Step 5: Run unit tests to verify Task 1 passes**

Run: `npx vitest run tests/unit/experienceReducer.test.ts tests/unit/fictionalFixture.test.ts`
Expected: PASS (all assertions green).

- [ ] **Step 6: Commit Task 1**

```bash
git add docs/superpowers/specs/2026-11-30-exclude-why-kl3-scene-design.md src/content/scenes.ts src/state/experienceReducer.ts src/state/experienceStorage.ts tests/unit/experienceReducer.test.ts tests/unit/fictionalFixture.test.ts
git commit -m "feat(scenes): add single-flag active scene registry excluding SC03"
```

---

### Task 2: Dynamic 6-Station Rail/Train, Runtime Exclusion in `App.tsx`, and Page 2 KL3 Copy

**Files:**
- Modify: `src/components/ProgressBar.tsx:1-118`
- Modify: `src/components/MetroTrain.tsx:181-192`
- Modify: `src/components/SceneShell.tsx:1-35`
- Modify: `src/App.tsx:1-75`
- Modify: `src/content/i18n.ts:231-238,534-541`
- Test: `tests/unit/sceneShell.test.tsx`
- Test: `tests/unit/sc01AndSc03.test.tsx`
- Test: `tests/unit/sc06EmployeeSim.test.tsx`

**Interfaces:**
- Consumes (from Task 1 `src/content/scenes.ts`): `ACTIVE_SCENES`, `INCLUDE_WHY_KL3_SCENE`, `getRailInsetPercent(stationCount: number): string`
- Produces:
  - `ProgressBar` and `MetroTrain` dynamically adapt grid columns and rail inset to `ACTIVE_SCENES.length` (6 stations when `INCLUDE_WHY_KL3_SCENE === false`).
  - `App.tsx` renders and prefetches `SC03Bridge` only when `INCLUDE_WHY_KL3_SCENE` is `true`.
  - `COPY.en.sc02.subtitle` and `COPY.ms.sc02.subtitle` carry the approved one-line KL3 definition.

- [ ] **Step 1: Update unit/component tests to specify 6-step shell, dynamic rail inset, Page 2 KL3 copy, and `SC02 -> SC04` flow**

- In `tests/unit/sceneShell.test.tsx`:
  - Assert `Step 1 of 6` (not `Step 1 of 7`), assert progress `<ol>` has 6 `<li>` items and does not contain `Why KL3`, and assert `ProgressBar` rail track and `MetroTrain` wrapper apply inline `left: 8.3333%` / `right: 8.3333%`.
- In `tests/unit/sc01AndSc03.test.tsx`:
  - Update progression test to mount `SC01Portal`, `SC02Journey`, and `SC04Action`, asserting `SC01 -> SC02` shows `Kirkpatrick Level 3 (KL3)`, `Continue` transitions directly to `SC04`, `Back` returns to `SC02`, and `Continue` returns to `SC04` with solved state retained.
  - Keep a second focused unit test mounting `<SC03Bridge />` directly inside `<ExperienceProvider>` to verify the dormant component still renders and unlocks cleanly when clicked.
- In `tests/unit/sc06EmployeeSim.test.tsx`:
  - Update full-journey ENG test to expect `Kirkpatrick Level 3 (KL3)` on `SC02`, click `Continue` directly into `SC04` (removing the `Connect Learning to Work` click), and complete `SC04 -> SC05 -> SC06 -> SC07 -> Replay`.
  - In the BM test, assert `Kirkpatrick Tahap 3 (KL3)` appears on `SC02` (`Perjalanan Pembelajaran`).

- [ ] **Step 2: Run component unit tests to verify they fail**

Run: `npx vitest run tests/unit/sceneShell.test.tsx tests/unit/sc01AndSc03.test.tsx tests/unit/sc06EmployeeSim.test.tsx`
Expected: FAIL (`Step 1 of 7` rendered, `SC02` missing `Kirkpatrick Level 3 (KL3)`, `App` still routes `SC02` to `SC03`).

- [ ] **Step 3: Update `ProgressBar.tsx`, `MetroTrain.tsx`, and `SceneShell.tsx` to use `ACTIVE_SCENES` and `getRailInsetPercent`**

- `src/components/SceneShell.tsx`: import `ACTIVE_SCENES` instead of `ALL_SCENES` so directional slide indices match active stations `0..5`.
- `src/components/ProgressBar.tsx`: import `ACTIVE_SCENES` and `getRailInsetPercent`. Compute `const railInset = getRailInsetPercent(ACTIVE_SCENES.length)`. Replace `left-[7.14%] right-[7.14%]` with `style={{ left: railInset, right: railInset }}`, and replace `grid-cols-7` with `style={{ gridTemplateColumns: \`repeat(${ACTIVE_SCENES.length}, minmax(0, 1fr))\` }}`. Update JSX comment to reflect dynamic station count.
- `src/components/MetroTrain.tsx`: import `getRailInsetPercent`. Replace `left-[7.14%] right-[7.14%]` on the rail anchor wrapper with `style={{ left: railInset, right: railInset }}` computed from `totalStations`.

- [ ] **Step 4: Gate `SC03Bridge` in `src/App.tsx` and update `sc02.subtitle` in `src/content/i18n.ts`**

- In `src/App.tsx`: import `INCLUDE_WHY_KL3_SCENE` from `./content/scenes`. Define `loadSC03` / `SC03Bridge` conditionally (`const loadSC03 = INCLUDE_WHY_KL3_SCENE ? () => import('./scenes/SC03Bridge') : null;`, `const SC03Bridge = loadSC03 ? lazy(() => loadSC03().then((m) => ({ default: m.SC03Bridge }))) : null;`), skip `loadSC03` inside `prefetchAll` when `null`, and render `{SC03Bridge && state.sceneId === 'SC03' && <SC03Bridge />}`. Because `INCLUDE_WHY_KL3_SCENE` is a `const false`, Vite tree-shakes the `SC03Bridge` dynamic import from `dist/`.
- In `src/content/i18n.ts`: update `COPY.en.sc02.subtitle` and `COPY.ms.sc02.subtitle` to the exact EN/BM strings in Global Constraints. Leave `COPY.en.sc03`, `COPY.ms.sc03`, and `scenesMeta.SC03` intact.

- [ ] **Step 5: Run full unit test suite, typecheck, and lint**

Run: `npm run typecheck && npm run lint && npm test`
Expected: `0` TypeScript errors, `0` ESLint errors, all Vitest files/tests PASS.

- [ ] **Step 6: Commit Task 2**

```bash
git add src/components/ProgressBar.tsx src/components/MetroTrain.tsx src/components/SceneShell.tsx src/App.tsx src/content/i18n.ts tests/unit/sceneShell.test.tsx tests/unit/sc01AndSc03.test.tsx tests/unit/sc06EmployeeSim.test.tsx
git commit -m "feat(ui,copy): align 6-station rail, gate SC03 runtime, add KL3 definition to SC02"
```

---

### Task 3: E2E Tests, Production Bundle Verification & Governance Docs

**Files:**
- Modify: `tests/e2e/poc.spec.ts`
- Modify: `tests/e2e/qa-audit.spec.ts`
- Modify: `storyboard.md`
- Modify: `content.md`
- Modify: `README.md`
- Modify: `AGENTS.md`
- Modify: `current-context.md`
- Modify: `decision-log.md`

**Interfaces:**
- Consumes: 6-scene active flow from Tasks 1–2 (`SC01 -> SC02 -> SC04 -> SC05 -> SC06 -> SC07`), `Step X of 6`, Page 2 KL3 copy, and tree-shaken `dist/` bundle.
- Produces: Passing Playwright E2E/a11y/bundle suite and synchronized root MasterPlan documentation.

- [ ] **Step 1: Update Playwright E2E specs (`tests/e2e/poc.spec.ts` and `tests/e2e/qa-audit.spec.ts`)**

- In `tests/e2e/poc.spec.ts`:
  - On `SC02` (desktop), assert `Kirkpatrick Level 3 (KL3)` is visible, click `Continue`, capture `train-mid-glide.png` between Station 2 -> Station 3 (`SC04`), and verify `Learning in Action` directly (removing `Why KL3 Matters` assertions/clicks).
  - On mobile `390x844`, after `SC02` `Continue`, assert `SC04` (`#sc04-heading`) directly (removing `sc03-mobile-390.png` and `Connect Learning to Work` click) and verify `Step 2 of 6` / `Step 3 of 6` and `0px` overflow.
  - In the `dist/` bundle check test, also assert no emitted JS filename matches `/SC03Bridge/i` (verifying dormant `SC03Bridge` is not shipped in the active build).
- In `tests/e2e/qa-audit.spec.ts`:
  - After `SC02` `Continue`, assert `#sc04-heading` is focused, verify `Back` returns to `#sc02-heading` and `Continue` returns to `#sc04-heading` (removing the `SC03` block).
  - After `Replay Experience` -> `Begin Your Journey` -> `SC02` `Continue`, assert `SC04` (`Continue` disabled / `Choose one option below:`) is visible directly instead of `Connect Learning to Work`.

- [ ] **Step 2: Build production bundle and run Playwright E2E suite**

Run: `npm run build && npm run test:e2e`
Expected: `npm run build` succeeds with no `SC03Bridge` chunk in `dist/assets/`; `npm run test:e2e` passes all 6 Playwright specs (`0` `axe-core` violations, `0` console/page errors, `0px` overflow across `320px`–`1920px`).

- [ ] **Step 3: Update root MasterPlan & governance docs**

Update `storyboard.md`, `content.md`, `README.md`, `AGENTS.md`, `current-context.md`, and `decision-log.md` to record:
- Active 6-scene click-driven flow (`SC01`, `SC02`, `SC04`–`SC07`; steps `1`–`6`), with Page 3 ("Why KL3 Matters", `SC03Bridge.tsx`) excluded via `INCLUDE_WHY_KL3_SCENE = false` in `src/content/scenes.ts` and retained dormant in source per team direction.
- Plain-language KL3 definition folded into `SC02` (`The Learning Journey`) in ENG & BM.
- Exact verified command outputs from Step 4 below in `current-context.md` and `decision-log.md`.

- [ ] **Step 4: Run final full verification suite**

Run: `npm run typecheck && npm run lint && npm test && npm run build && npm run test:e2e`
Expected: All 5 commands exit `0` with zero warnings/errors.

- [ ] **Step 5: Commit Task 3**

```bash
git add tests/e2e/poc.spec.ts tests/e2e/qa-audit.spec.ts storyboard.md content.md README.md AGENTS.md current-context.md decision-log.md
git commit -m "test,docs: align E2E suite and MasterPlan docs for 6-scene flow"
```
