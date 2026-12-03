# MRANTI KL3 — Animated Metro Railway Enhancement Spec

**Date:** 2026-12-02
**Baseline Commit:** `360f834` (Safety tag: `archive/pre-metro-railway`)
**Status:** Approved by owner — ready for implementation

---

## 1. Objective & Scope

Enhance the existing six-station header progress indicator (`ProgressBar.tsx` + `MetroTrain.tsx`) with a minimalist, responsive SVG double-rail railway with evenly spaced sleepers and frame-locked train motion, while keeping:
- The exact existing MRANTI Express train SVG artwork (`viewBox="0 0 64 20"`).
- The *Learning in Motion* light visual system, 6 active scenes (`SC01`, `SC02`, `SC04`–`SC07`; `SC03` dormant), assessment feature flag (`FEATURE_FLAGS.employeeJotformSimulation = false`), ENG/BM localization, and opt-in audio controls.
- Zero new runtime dependencies (uses existing React 19 + GSAP 3.15 + SVG).

---

## 2. Visual Railway & Train Alignment

### Shared Geometry (`src/content/scenes.ts`)
- Station markers, double rails, sleepers, and train anchor share the exact same horizontal inset (`getRailInsetPercent(ACTIVE_SCENES.length)` = `8.3333%` for 6 stations) so every station center sits mathematically at `0%`, `20%`, `40%`, `60%`, `80%`, and `100%` of the railway span at every viewport width (`320px`–`1920px`).

### Responsive SVG Railway (`src/components/MetroRailwayTrack.tsx`)
- Decorative (`aria-hidden="true"`), layered cleanly behind the 6 interactive station `<button>` markers (`z-0` vs markers `z-10`).
- **Two thin parallel rails:** Top and bottom rails separated by a crisp minimalist gauge (`4.5px` apart inside an `11px`-tall SVG), using `vectorEffect="non-scaling-stroke"` / crisp SVG strokes so lines stay hairline-sharp on both mobile (`320px`) and ultrawide (`1920px`).
- **Evenly spaced sleepers:** Subtle vertical sleeper ties (`#CBD9E0` upcoming, `#5FA8B0` traversed) evenly distributed along the railway span using an SVG `<pattern>` so sleeper density scales cleanly with viewport width without stretching or squishing!
- **Colours (theme tokens & brief fallbacks):**
  - Upcoming rails: `#B3CAD5` · Upcoming sleepers: `#CBD9E0`
  - Traversed rails: `#007D87` (Ocean Teal) · Traversed sleepers: `#5FA8B0`
- **No continuous idle motion:** Remove `.animate-train-idle` (continuous floating bob) and `.animate-pulse-sweep` (continuous rail shimmer) from `tokens.css`, `MetroTrain.tsx`, and `ProgressBar.tsx`.

### Train Alignment (`src/components/MetroTrain.tsx`)
- Reuse the exact existing MRANTI Express SVG artwork (`viewBox="0 0 64 20"`, `#092354` → `#0D3470` → `#007D87` body, `#38D5E5` livery stripe & cabin windows, subtle nose headlamp).
- Seat the train's lower undercarriage directly onto the top rail edge with zero floating gap, zero label overlap, and zero endpoint clipping (`8.3333%` inset provides ample clearance on `320px`–`1920px`).

---

## 3. Station State Semantics (`current` / `visited` / `completed`)

Extend `ExperienceState` (`src/state/experienceTypes.ts`, `experienceReducer.ts`, `experienceStorage.ts`) to separate:
- **`current`** (`sceneId`): the active scene (`aria-current="step"`).
- **`visitedScenes: SceneId[]`**: starts with `['SC01']`; adds every scene the user actually lands on.
- **`completedScenes: SceneId[]`**: starts with `[]`; adds a scene when the user intentionally progresses past it via `NEXT` (and marks `SC07` completed upon reaching `SC07` or replaying after reading).

### Key Behavioral Rules
1. **Direct station jump (e.g., Step 1 → Step 5 via `GO_TO_SCENE`):**
   - `SC05`/`SC06` destination becomes `current` and is added to `visitedScenes`.
   - Intermediate skipped stations (e.g., Steps 2, 3, 4) remain **unvisited and uncompleted** — zero automatic checkmarks!
   - Train glides smoothly across intermediate stations without stopping or glowing them; arrival halo activates **only at the destination station**.
2. **Navigating backwards (`BACK`, `GO_HOME`, or jumping to an earlier station):**
   - Previously `completedScenes` **retain** their completion checkmarks.
3. **Visual distinction (not color alone):**
   - **Current:** Bold Ocean Teal ring + halo + step number (dot on mobile) + bold teal desktop label.
   - **Completed (not current):** Solid Ocean Teal circle + `✓` checkmark icon + navy bold desktop label.
   - **Visited (not completed, not current):** Teal-tinted border/ring + step number + medium navy desktop label.
   - **Unvisited / skipped:** Muted `#B3CAD5`/`#C1D5E3` border + step number + muted slate desktop label.
4. **Replay (`REPLAY`):** Resets `sceneId: 'SC01'`, `visitedScenes: ['SC01']`, `completedScenes: []`.
5. **Storage migration (`experienceStorage.ts`):** Safely hydrates persisted `visitedScenes` / `completedScenes` from `sessionStorage` (defaulting legacy sessions without those arrays to `[sceneId]` visited and `[]` completed — never falsely marking unvisited scenes).

---

## 4. Animation Timing, Synchronization & Edge Cases

- **Synchronized GSAP Motion Proxy (`0`–`100` track percentage):**
  - Maintain a live `positionPctRef` storing the train's exact real-time percentage position (`0`–`100`) so rapid clicks or mid-flight reversals retarget smoothly from the train's **actual in-flight position** rather than snapping!
  - On every GSAP `onUpdate`, update both:
    - Train anchor `left: ${pos}%` (or GPU-friendly positioning within the shared inset container)
    - Traversed railway SVG `clipPath` `<rect width="${pos}%" />`
- **Distance-Aware Timing (Capped ≤ 1,200 ms total):**
  - 1-station adjacent hop: `0.90 s` smooth `power2.inOut` travel (departure pitch `0–160ms` → cruise glide → deceleration settle) + `0.28 s` destination-only arrival halo ≈ `1.18 s`.
  - Multi-station jump (`2`–`5` hops): `travelDuration = Math.min(0.98, 0.82 + (hops - 1) * 0.04)` s + `0.22 s` arrival halo ≈ **`≤ 1.20 s` max**!
- **Reverse Movement:** Flips train orientation cleanly (`scaleX: -1`) during backward travel and rotates smoothly back forward (`scaleX: 1`) after settling at destination.
- **Non-Blocking:** Scene content and buttons respond immediately on click; GSAP never blocks input.
- **Initial Load & Refresh:** Places train & traversed rail clip immediately at `currentIndex` with zero animation replay.
- **Resize During Travel:** Percentage-based shared geometry keeps rails, sleepers, train, and stations locked at all widths without recalculation flicker.
- **`prefers-reduced-motion: reduce`:** Instantly snaps train and traversed rail to destination with zero travel animation, zero arrival halo, and zero idle motion.

---

## 5. Verification & Deliverables

- Git checkpoint tag: `archive/pre-metro-railway` at `360f834`.
- Before & after screenshots (desktop `1366×768` & mobile `390×844`) + WebM animation recording of forward, backward, and Step 1 → Step 5 direct jump.
- 8-viewport EN/BM responsive & accessibility audit (`320`, `375`, `390`, `430`, `768`, `1366`, `1920`, and short mobile `844×390`), rapid-click interruption test, refresh persistence test, reduced-motion test, and live performance/CLS capture.
- Full technical checks: `detect.mjs`, `npm run typecheck`, `npm run lint`, `npx vitest run`, `npm run build`, `npm run test:e2e`.
- Update MasterPlan docs (`storyboard.md`, `design.md`, `current-context.md`, `decision-log.md`) and present locally for review before deployment.

