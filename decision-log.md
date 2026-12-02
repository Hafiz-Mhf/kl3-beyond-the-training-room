# Decision log
- V2 archived unchanged as historical planning.
- V3.1: original storyboard creative master; team site separate functional reference (user direction).
- V3.1: employee and supervisor POV included, actual notification screenshot retained (user direction).
- V3.1: 15 scenes and 140–205s proposed baseline, not measured; optional detailed practice.
- Email/AMP paused (user direction). NCS planned later, rights pending.
- Fresh native static workspace proposed; no implementation yet.
- Updated generated storyboard unavailable due to generation errors; use textual storyboard and original visual references.
- Manager form and confirmation missing; conceptual placeholders only.


## V3.2 — 27 November 2026
- Accepted React + TypeScript + Vite technical direction; supersedes native static implementation proposal above.
- Tailwind/custom CSS, GSAP/ScrollTrigger, SVG/2.5D, Howler, Lucide; Context/useReducer. Three.js deferred.
- Dependency versions, license verification and performance budgets require validation; no implementation yet.
- Existing 15-scene storyboard, content, workflow and reference hierarchy unchanged.

## V3.3 — Website development focus
- Owner removed the RM0 restriction and email distribution concerns from active coding scope.
- Retain simulated email interfaces as authoritative workflow references; no real sends or submissions.
- Evaluate tools on technical and creative merit; no purchases without explicit approval.
- V3.2 stack and 15-scene baseline retained. Local website implementation and testing are priorities; public release remains gated.


## Latest decision
Balanced Option A+D, eight click-driven scenes, simplicity, latest storyboard and UI/UX direction accepted. Three-scene local POC next; older 15-scene and optional-core plans superseded.

## POC Milestone — 27 November 2026
- Approved Approach 1: React 19 + strict TypeScript + Vite 8 + Tailwind CSS 4 + GSAP 3.15 (`@gsap/react`, no ScrollTrigger) + Lucide React + `useReducer`/Context; Rive/Three.js/Howler deferred.
- Kept supplied `mranti-logo.png` ("MRANTI 30 Years") inside a light frosted header pill for WCAG AA contrast on `#06112E`.
- Adopted actual bilingual EN/BM Jotform labels in SC06 with Malay typo corrected (`Tarikh Pembelanjaran` -> `Tarikh Pembelajaran`).
- Implemented zero-license Web Audio API synthesized SFX (off by default) plus a clean local drop-in slot (`src/assets/audio/`) for future owner-supplied music.
- Pinned `eslint@^9` and `@eslint/js@^9` to maintain clean peer compatibility with `eslint-plugin-jsx-a11y@6.10.2`.
- Completed and verified local SC01/SC03/SC06 POC (`typecheck`, `lint`, Vitest 9/9, production `build`, Playwright + `axe-core` 3/3). Owner approved expansion to all 8 scenes.

## Full Eight-Scene Milestone — 27 November 2026
- Expanded application to all eight scenes (SC01–SC08) with 8-segment responsive progress bar, carrying SC06 fictional responses into SC07 Supervisor POV review.
- Retained strict workflow honesty in SC07 (actual notification wording "A task is assigned to you.", `Jotform <noreply@mranti.my>`, 3-day instruction, conceptual responsibilities only with zero invented manager approval controls).
- Verified full 8-scene suite: `typecheck`, `lint`, Vitest 9/9, production `build` (111.98 kB gzipped JS), Playwright + `axe-core` 3/3 (desktop + 320px mobile, reduced motion, zero outbound requests, dist privacy scan). Local preview only; public deployment remains gated.

## Motion, Typography & Gamification Upgrade — 27 November 2026
- Approved Option A (Elevated Cinematic + Light Gamification) using pure GSAP + lightweight HTML5 Canvas 2D particles + crafted SVG/CSS 3D (zero added runtime dependencies).
- Added `AmbientBackdrop`, `KineticHeading` (accessible `aria-label` + word-reveal GSAP choreography), `ParticleBurst`, SC01 3D pointer-tilt portal + warp transition, SC02 sweeping energy rail, SC03 Bezier orb-racing bridge, SC04 2-choice "Make Your Move" challenge, SC05 3D flip cards + interactive Month 1–3 timeline, SC06 handoff transfer beam, SC08 horizon finale + 4 takeaways, and expanded zero-license Web Audio API SFX cues.
- Verified full suite: `typecheck`, `lint`, Vitest 9/9, production `build` (117.24 kB gzipped JS), Playwright QA 5/5 (`LCP=132.0ms`, `CLS=0.0000`, `0` axe WCAG 2.2 AA violations, `0` console/page/network errors).

## Footer Refinement & ENG | BM Localization — 27 November 2026
- Refined footer to strictly the 3 MRANTI tagline pillars (`WIN TOGETHER | BE THE CHANGE | ACCELERATE IMPACT`) with cyan hairline dividers, single-line balanced from 320px mobile to desktop.
- Added header `ENG | BM` segmented toggle (`LanguageToggle.tsx`), synced `<html lang="en" | "ms">`, and typed `src/content/i18n.ts` dictionary (zero external i18n dependencies).
- Rewrote ENG copy into warm casual corporate English and crafted natural Malaysian casual-corporate BM across all 8 scenes while keeping real Jotform bilingual labels and official supervisor email subject recognizable in SC06/SC07.
- Verified full ENG + BM suite: `typecheck`, `lint`, Vitest 10/10, production `build` (123.31 kB gzipped JS), Playwright QA 5/5 (`LCP=204.0ms`, `CLS=0.0000`, `0` axe WCAG 2.2 AA violations, `0` overflow at 320px/768px/1366px).

## SC01 Twin-Door Opening Gate, BM Copy Tweaks & Header Polish — 27 November 2026
- Refined BM terminology per owner feedback: `penyelia` -> `pengurus`, `Aliran` -> `Perjalanan`, SC01 BM title -> `Dari Teori ke Praktik`.
- Replaced SC01 3D tilt portal with Option A Centered Twin-Door Architectural Opening Gate (`SC01Portal.tsx`): sealed twin doors with pulsing cyan energy lock unlock and slide open horizontally inside `<clipPath id="gateDoorwayClip">` on CTA click, revealing glowing workplace skyline before gliding into SC02.
- Polished header (`SceneShell.tsx`, `LanguageToggle.tsx`, `AudioControls.tsx`, `ProgressBar.tsx`): added top 2px luminous cyan hairline, frosted command bar, clickable beveled MRANTI 30 Years logo crest dispatching `GO_HOME` (returns to SC01 preserving locale & audio; smooth-scrolls to top if already on SC01), unboxed two-tone `KL3 Quick Guide` / `KL3 Panduan Pantas` lockup, unified architectural control deck (`ENG | BM` + divider + `SFX | Music`) with `>=44px` touch targets, and glowing active step indicator.
- Verified full suite: Impeccable `detect.mjs` (`0` findings), `typecheck`, `lint`, Vitest 10/10, `build` (124.04 kB gzipped JS), Playwright QA 5/5 (`LCP=200.0ms`, `CLS=0.0010`, `0` axe WCAG 2.2 AA violations, `0` overflow across `320px`/`768px`/`1366px`), and desktop + mobile visual screenshot inspection.

## Button Affordance & Clickability Pass — 27 November 2026
- Fixed Tailwind v4 `cursor: default` on buttons by adding global `button:not(:disabled) { cursor: pointer; }` and `button:disabled { cursor: not-allowed; }` in `src/styles/tokens.css`.
- Added explicit `lockedHint` bottom-right cues + `Lock` icon state in `NavigationBar.tsx` for every gated screen (`SC03` Connect, `SC04` Make Your Move, `SC06` Q2/Q3, `SC07` View Task) in ENG & BM so readers always see what unlocks the next step.
- Upgraded interactive signifiers across scenes: clickable `SC01` Opening Gate (`gateOpenAria`), `SC02` stage card `Viewing` / `Tap to view >` indicators, `SC03` highlighted `Connect Learning to Work ->` ring, `SC04` `Selected`/`Tap >` area cues + `Choose one option below:` + `A`/`B` keycap option cards, `SC05` cyan flip CTA pill + Month tap hint/chevrons, `SC06` radio circles & `Required · Pick one` / `Selected` badges on Q2/Q3, and `SC07` primary `View Task ->` elevation + attention ring.
- Verified full suite: Impeccable `detect.mjs` (`0` findings), `typecheck`, `lint`, Vitest 10/10, `build` (125.73 kB gzipped JS), Playwright QA 5/5 (`LCP=240.0ms`, `CLS=0.0000`, `0` axe WCAG 2.2 AA violations), and visual screenshot review across `SC03`, `SC04`, `SC06`, and `SC07`.

## Connected Journey Metro Rail, Reload Persistence, Favicons & GitHub Push — 27 November 2026
- Updated BM header label `Panduan Pantas` -> `Panduan Ringkas`, grayed out read-only SC06 form boxes (`bg-slate-200/80 text-slate-700 cursor-not-allowed resize-none`), and generated transparent rounded-corner KL3 favicons in `public/`.
- Pushed clean `main` branch to `https://github.com/Hafiz-Mhf/kl3-beyond-the-training-room.git` (excluding `/references/`, `/assets/`, `dist/`, `node_modules/` and zero personal `@mranti.my` emails).
- Upgraded `ProgressBar.tsx` to Option A Connected Journey Metro Rail (display-only 8 circular milestone nodes connected by animated blue-to-cyan progress track, responsive dot rail on 320px mobile).
- Added `sessionStorage` persistence (`src/state/experienceStorage.ts` + `ExperienceContext.tsx`) so page reloads keep current scene, sub-step, locale, and answers, while clicking the MRANTI logo (`GO_HOME`) returns to `SC01`.

## Stakeholder Mobile UX Pass (Headings & Inline Accordions) — 27 November 2026
- Decoupled progress chrome from scene headings: removed `11px` duplicate scene title from `ProgressBar.tsx` mobile row (now shows `Step X of 8` + compact Act label) and standardized prominent purpose-first `<h1>` titles (`28–32px` mobile / `36–48px` desktop) across all 8 scenes (`SC01`–`SC08`) in ENG & BM.
- Hardened mobile/WhatsApp in-app WebView viewport behavior: switched `SceneShell.tsx` to `min-h-[100dvh]` + `justify-start sm:justify-center`, increased `KineticHeading.tsx` `scroll-mt-36`, and added `requestAnimationFrame` scroll-to-top guard so `<h1>` never clips under sticky header.
- Converted `SC04Action.tsx` (`<1024px`) and `SC02Journey.tsx` (`<640px`) to single-open inline expandable accordions via `useMediaQuery` (`useSyncExternalStore`) so scenarios/choices/details expand directly under the tapped card without scrolling past remaining cards, while retaining per-area completed choices (`Done` / `Selesai` badge) and preserving desktop layouts.
- Tightened mobile card spacing and responsive wrapping across `SC01`, `SC02`, `SC03`, `SC04`, `SC05`, `SC06`, `SC07`, and `SC08`.
- Verified full suite: Impeccable `detect.mjs` (`0` findings), `typecheck`, `lint`, Vitest 11/11, `build` (127.60 kB gzipped JS), Playwright QA 6/6 (including `390x844` mobile heading position & SC04 inline accordion retained-state test, `LCP=176.0ms`, `CLS=0.0000`, `0` axe WCAG 2.2 AA violations), and visual inspection of mobile & desktop screenshots.

## Mobile Vertical Balance & Safe-Area Polish — 27 November 2026
- Replaced global `<main>` top-pinning (`justify-start sm:justify-center`) with CSS safe vertical centering (`<div className="my-auto w-full">` inside flex `<main>`) in `SceneShell.tsx`, balancing compact scenes (`SC01`, `SC02`, `SC03`, `SC06` email/handoff, `SC07` notification/role, `SC08`) evenly between header and footer while automatically collapsing to top-aligned scroll on tall/landscape viewports with zero `<h1>` clipping.
- Added `viewport-fit=cover` in `index.html` and `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` padding on sticky header and footer.
- Scaled `SC01Portal.tsx` Gate SVG cleanly for mobile portrait (`h-[clamp(184px,34dvh,276px)] sm:h-auto` with `preserveAspectRatio="xMidYMid slice"` inside a crisp outer `border` frame), preserving full arch/runway geometry on portrait phones and exact `560x310` desktop presentation.
- Verified full suite: `detect.mjs` (`0` findings), `typecheck`, `lint`, Vitest 11/11, `build` (127.69 kB gzipped JS), Playwright QA 6/6 (portrait `390x844` symmetric vertical balance `|topGap - bottomGap| <= 40px`, landscape `844x390` zero clipping/overflow, `320x568`, `1366x768`, `LCP=156.0ms`, `CLS=0.0000`, `0` axe WCAG 2.2 AA violations).

## Stakeholder Content & Flow Revision: 7-Scene Architecture (SC05 Removal) — 27 November 2026
- Removed standalone `SC05Assessment.tsx` (3D flip cards and Month 1/2/3 split) per stakeholder clarification: employees gain skills during training, can start applying immediately after training across the full 3-month workplace application window (up to 6 months for complex programmes), and receive the KL3 assessment email with learning objectives after 3 months.
- Reduced and renumbered flow to seven click-driven scenes (`SC01`–`SC07`): `SC04` (`Learning in Action`) now transitions directly to `SC05` (`SC05EmployeeSim.tsx`), followed by `SC06` (`SC06SupervisorSim.tsx`) and `SC07` (`SC07Close.tsx`).
- Consolidated concise Learn / Apply / Impact guidance inline beneath Q1, Q2, and Q3 in `SC05EmployeeSim.tsx` and surfaced the accurate 3-month post-training application timeline in `SC02Journey.tsx` and `SC05EmployeeSim.tsx` Step 1 (`Email`) in ENG & BM.
- Updated `ProgressBar.tsx` to 7-node centered Metro Rail (`grid-cols-7`, `left/right-[7.14%]`), cleaned up semantic sub-step state (`employeeStep` / `supervisorStep`, `sessionStorage` `v2`), removed unused `'flip'` SFX, `.flip-*` CSS, and `REFLECTION_PILLARS`/`MONTH_PHASES` fixture exports, and updated MasterPlan docs (`storyboard.md`, `content.md`, `workflow.md`, `AGENTS.md`, `README.md`).
- Verified full suite: `detect.mjs` (`0` findings), `typecheck`, `lint`, Vitest 11/11, `build` (126.05 kB gzipped JS), Playwright QA 6/6 (`LCP=148.0ms`, `CLS=0.0000`, `0` axe WCAG 2.2 AA violations).

## Stakeholder Terminology & Introduction Polish (SC05 & SC06) — 27 November 2026
- Updated employee scene title to **Self-Assessment by Employee** / **Penilaian Kendiri oleh Staf** (`Employee Self-Assessment` / `Penilaian Kendiri Staf` in compact Metro Rail navigation) and supervisor scene to **Validation by Supervisor** / **Pengesahan oleh Pengurus** (`Supervisor Validation` / `Pengesahan Pengurus`), eliminating `"POV"` jargon.
- Replaced SC05 intro with stakeholder-approved two-paragraph wording clarifying that the KL3 email arrives 3 months after completing a training programme registered by Talent Development, paired with concise natural BM equivalent and clean separation from immediate post-training application timing.
- Refined sub-step labels (`3. Assessment Questions`, `4. Submission to Supervisor`, `1. Email Notification`, `2. Review Submission`) while keeping all official Jotform questions, bilingual labels, and supervisor email wording unchanged.
- Verified full suite: `detect.mjs` (`0` findings), `typecheck`, `lint`, Vitest 11/11, `build` (126.25 kB gzipped JS), Playwright QA 6/6 (`LCP=136.0ms`, `CLS=0.0000`, `0` axe WCAG 2.2 AA violations), and visual review across desktop & `390x844` mobile.

## Positive Learning Application Messaging Pass — 27 November 2026
- Replaced honesty-focused remarks across `SC02`, `SC05`, and `SC07` (`i18n.ts`, `SC05EmployeeSim.tsx`, `fictionalFixture.ts`) with positive, application-focused encouragement in ENG & BM (`"Every change matters, whether big or small..."` / `"Setiap perubahan bermakna, sama ada besar atau kecil..."`, visually emphasizing the lead sentence in `SC05` Step 3, and `"Every change matters. Even small improvements in your behaviour or work practices count."` in `SC07`).
- Preserved neutral, non-pressuring Yes/No response options and official Jotform questions unchanged.

## V2 Visual Refresh (Option B — Learning in Motion + Plus Jakarta Sans) — 27 November 2026
- Created isolated revision branch `feat/kl3-v2-experience-refinement` while preserving V1 dark production baseline untouched on `main` (`debe1b2`).
- Replaced `@fontsource/space-grotesk` with `@fontsource/plus-jakarta-sans@5.3.0` (`OFL-1.1`, `0 vulnerabilities`) alongside `@fontsource/inter` for warm, modern geometric display typography matching the approved V2 reference.
- Recoloured global design tokens (`src/styles/tokens.css`), `SceneShell`, `AmbientBackdrop` (removed technical grid overlay per `detect.mjs`; added soft aqua/blue/lavender sweeping SVG ribbons + subtle light Canvas 2D nodes), `ProgressBar`, `NavigationBar`, `LanguageToggle`, `AudioControls`, `KineticHeading`, `ParticleBurst`, and all 7 scenes (`SC01`–`SC07`) to Option B light theme (`#F8FCFF`, `#E8F4FA`, `#092354`, `#007D87`, `#38D5E5`, `#B5B8F5`, `#52667E`).
- Preserved all existing V1 layouts, twin sliding portal door SVG + GSAP animation (recoloured to frosted Ice Blue/Ocean Teal with sunlit workplace skyline), journey platforms, suspension bridge, SC04 pastel icon chips + inline mobile accordions, click-driven nav, audio/SFX, `ENG | BM` toggle, native MRANTI 30 Years logo (no white pill box), and official tagline.
- Completed remaining terminology alignments: `SC05` Step 2 → `2. Employee & Training Details` (`2. Maklumat Staf & Latihan`), `SC06` → `Assessment by Supervisor` (`Penilaian oleh Pengurus`, compact nav `Supervisor Assessment` / `Penilaian Pengurus`).
- Verified full suite: Impeccable `detect.mjs` (`0` findings), `typecheck`, `lint`, Vitest 11/11, production `build` (`126.97 kB` gzipped JS, `19.26 kB` gzipped CSS), Playwright QA 6/6 across all 7 viewport widths (`320`, `375`, `390`, `430`, `768`, `1366`, `1920`, `LCP=172.0ms`, `CLS=0.0000`, `0` axe WCAG 2.2 AA violations across all 7 scenes), and visual review of V2 desktop & mobile screenshots.

## Dynamic Music Island & 2-Track NCS Playlist (30% Default Volume, Tab Auto-Pause, Default SFX ON) — 27 November 2026
- Added two owner-supplied NoCopyrightSounds tracks: `src/assets/audio/lighthouse-ncs.mp3` (`JJD & Azertion - Lighthouse (feat. PhiloSofie)`, `https://ncs.io/lighthouse`) and `src/assets/audio/somebody-like-me-ncs.mp3` (`JJD, Halvorsen, Division One (KR) - Somebody Like Me`, `https://ncs.io/jjdsomebody`).
- Built header-anchored Deep Navy Dynamic Music Island (`src/components/MusicIsland.tsx`, `#092354` capsule with Fresh Aqua `#38D5E5` animated EQ bars, morphing expanded card with track switcher `01`/`02`, Prev/Play-Pause/Next transport, interactive progress scrubber, `0–100%` volume slider defaulting at `30%` with smooth `600ms` fade-in, auto-advancing playlist, `Esc`/outside-click dismiss, and NCS attribution links).
- Added automatic tab-switch silence (`visibilitychange` & `pagehide` pause playback automatically when switching away and resume smoothly on return if not muted) and enabled synthesized UI SFX by default (`sfxEnabled: true`).
- Persists `sfxEnabled`, `musicEnabled`, `musicVolume` (default `0.3`), and `musicTrackIndex` across reloads via `sessionStorage`; honors `prefers-reduced-motion` and mobile `>=44px` touch ergonomics with zero overlap over `Back`/`Continue`.

## MRANTI Express Animated Metro Rail Train & Header Refinement — 27 November 2026
- Enlarged native MRANTI 30 Years header logo (`28px` mobile / `32px` tablet / `36px` desktop, `20px` safe fit on `320px`), unified header control deck to cohesive `rounded-full` capsules, quieted active `SFX` to clean unboxed teal icon+label, and softened Metro Rail sweep shimmer (`via-white/45`).
- Added custom inline SVG **MRANTI Express** bullet train (`src/components/MetroTrain.tsx`) riding an overhead maglev rail lane above `ProgressBar.tsx` stations `1`–`7`, frame-locked via GSAP `useLayoutEffect` `fromTo` with the teal rail fill (`0.86s`–`1.05s`, `power2.inOut`, static initial ref to prevent React snap/teleport), featuring launch/brake tilt, 3 speed streaks, headlight beam, destination arrival ripple ring, directional flip on `Back`/`GO_HOME`, synchronized directional scene slide in `SceneShell.tsx`, and `prefers-reduced-motion` instant snap. Spec recorded in `docs/superpowers/specs/2026-11-27-metro-express-train-design.md`.

## Comprehensive Quality Audit & Post-Audit Refinement Pass (Sprints A, B & C) — 28 November 2026
- Conducted full 10-part multidisciplinary audit recorded in `quality-audit/` (`8.86 / 10`, Conditional Go; 0 P0, 4 P1, 6 P2, 4 P3).
- Executed owner-approved Sprint A + Sprint B + Sprint C refinements locally without altering the Learning in Motion identity, 7-scene flow, or official assessment workflow:
  - **Performance (`PERF-01`):** Switched `@fontsource` to Latin-only imports (`74 → 14` files, `-72%` font bytes, `-41%` gzip CSS), lazy-loaded `SC02`–`SC07` with idle prefetch (`426 kB → 373 kB` initial JS), re-encoded NCS MP3s to `128 kbps` (`13.8 MB → 5.4 MB`), added immutable `/assets/*` cache headers in `vercel.json` (`dist/` `-59%` overall: `15.88 MB → 6.54 MB`).
  - **Responsive (`RESP-01`, `RESP-02`):** Reduced sticky header height (`177px → 157px` desktop, `149px → 133px` mobile) while preserving `36px` logo size, made header `static` at `max-height: 500px` (landscape & `200%` zoom), moved `SC04` `Continue` above the `768px` laptop fold (`717px`), and replaced fixed 2-row `<textarea>` fields on `SC05` Learning Objectives & Q1 with auto-fitting read-only textboxes (`0` mobile clipping).
  - **Accessibility (`A11Y-01`–`03` + WCAG 2.5.3):** Added transient `navigationCount` so initial `SC01` load preserves Tab #1 on `Skip to content` while subsequent transitions focus the new `<h1>`; widened `ENG`/`BM` toggles to `44×44px` at `360px+` (`0px` overflow at `320px`); replaced pointer-only music progress bar with native accessible `<input type="range">`; aligned `ENG`, `BM`, and `SFX`/`Bunyi` `aria-label`s to include visible button text.
  - **Hygiene, Copy & Visual Polish (`TECH-01`–`03`, `COPY-01`, `MOTION-01`, `VISUAL-01`):** Added `public/og-kl3-guide.png` (`1200×630`) + OG/Twitter tags in `index.html`, pruned dead `fictionalFixture.ts` exports, updated `package.json` (`2.0.0`) & `asset-register.md`, polished BM phrasing (`"itu"`/`"sahaja"`), clamped `fadeInVolume` progress to `[0, 1]` (fixing `IndexSizeError` edge case), added `tests/unit/audioEngine.test.ts` & clean JSDOM stubs, framed `SC07` particles around the horizon halo, and added soft light rays to `SC01`.
- Verified locally: `typecheck`, `lint`, Vitest (`6 files / 14 tests`, zero stderr warnings), `build` (`1.30s`), Playwright E2E (`6/6`, `LCP=220ms`, `CLS=0.0000`), and post-fix Chromium/axe verification (`0` WCAG 2.0/2.1/2.2 AA violations, `0` console/page errors). Awaiting owner approval to commit and deploy to Vercel.

## Exclude Page 3 ("Why KL3 Matters" / SC03) via Single-Flag Active Registry — 30 November 2026
- Excluded Page 3 (`SC03Bridge.tsx`, "Why KL3 Matters") from the active user flow per team direction while retaining it dormant in source for easy one-flag restoration (`docs/superpowers/specs/2026-11-30-exclude-why-kl3-scene-design.md`).
- Added `INCLUDE_WHY_KL3_SCENE = false`, `ACTIVE_SCENES`, `ACTIVE_SCENE_IDS`, and `getRailInsetPercent(stationCount)` in `src/content/scenes.ts`, deriving `SCENE_ORDER` (`experienceReducer.ts`), `VALID_SCENES` + stale `'SC03'` → `'SC02'` fallback (`experienceStorage.ts`), `SceneShell`, `ProgressBar`, and `MetroTrain` dynamically for 6 stations (`gridTemplateColumns: repeat(6, minmax(0, 1fr))`, `8.3333%` rail inset).
- Wired compile-time `__INCLUDE_WHY_KL3_SCENE__` in `vite.config.ts` and `vitest.config.ts` from `src/content/scenes.ts` so Vite 8 omits `SC03Bridge` from `dist/` completely while keeping `SC03Bridge.tsx` typechecked, linted, and unit-tested.
- Folded one-line plain-language "Kirkpatrick Level 3 (KL3)" / "Kirkpatrick Tahap 3 (KL3)" definition into `SC02` (`The Learning Journey`) subtitle in ENG & BM.
- Updated `tests/e2e/poc.spec.ts` (portable repo-local screenshot output under `test-results/`, 6-scene ENG/BM/mobile assertions, `dist/` dormant-chunk check), `tests/e2e/qa-audit.spec.ts`, `playwright.config.ts` (`workers: 1` for deterministic local preview execution), and root MasterPlan docs (`storyboard.md`, `content.md`, `README.md`, `AGENTS.md`, `current-context.md`).
- Verified full suite: `typecheck` (`0` errors), `lint` (`0` errors), Vitest (`6 files / 16 tests passed`, zero stderr warnings), `build` (`2.38s`, zero `SC03Bridge` chunk), Playwright E2E (`6/6 passed`, `LCP=400.0ms`, `CLS=0.0000`, `0` axe WCAG 2.0/2.1/2.2 AA violations, `0px` overflow across `320`–`1920px`).

## Stakeholder Feedback & Mobile Experience Refinement (SC04 Direct Examples + SC06 Supervisor Evaluation) — 30 November 2026
- **SC04 Simplification:** Replaced the 2-choice *Make Your Move* quiz in `SC04Action.tsx` with direct BOMBA-anchored workplace application examples across *Knowledge Sharing*, *Work Improvement*, *Problem Solving*, and *Collaboration and Innovation* under the exact stakeholder description `"Learning can be demonstrated in various ways such as the following:"` (BM: `"Pembelajaran boleh ditunjukkan melalui pelbagai cara seperti berikut:"`). Removed obsolete `sc04ChallengeSolved` / `SOLVE_CHALLENGE` state, quiz copy, `ParticleBurst` trigger, and `'spark'`/`'nudge'` SFX cues; `Continue` is always unlocked without requiring every card to be opened.
- **SC04 Mobile Optimization:** Tightened compact single-open inline accordion (`min-h-[54px]` cards, concise collapsed taglines, context-aware scroll only when an expanded card clips outside viewport). Reduced `390×844` page height from `1240px` (`333px` scroll to `Continue`) to `844px` (`0px` scroll to both example and `Continue`); `375×667` reduced from `1240px` (`510px` scroll) to `769px` (`39px` scroll, `0px` scroll for example). Verified `exampleFullyVisible = true` and `0px` horizontal overflow across all 12 mobile/tablet/desktop viewports (`320×568`–`1920×1080`) in EN & BM.
- **SC06 Supervisor Evaluation Terminology:** Replaced `Supervisor Assessment` / `Assessment by Supervisor` with `Supervisor Evaluation` (BM: `Penilaian oleh Penyelia` / `Penilaian Penyelia`, harmonizing BM across `SC02`, `SC05`, `SC06`, and `SC07` to `Penyelia` per stakeholder feedback) across Metro Rail, scene headings, handoff CTA, badges, and `aria-label`s. Kept `Employee Self-Assessment` and authentic Jotform notification text (`"A task is assigned to you."`, `"Manager's Evaluation is assigned to you. Please complete this task within 3 days from receipt date."`) untouched.
- **Active Scene Count Note:** Kept Page 3 (`SC03`) excluded via `INCLUDE_WHY_KL3_SCENE = false` in `src/content/scenes.ts` per prior owner direction earlier today (flipping to `true` restores the 7-scene layout without rail-math edits).

## Employee Self-Assessment Refinement (`SC05` Two-Tab Read-Only Preview) — 2 December 2026
- **Design & Plan:** Recorded in `docs/superpowers/specs/2026-12-02-employee-self-assessment-refinement-design.md` and `docs/superpowers/plans/2026-12-02-employee-self-assessment-refinement.md`.
- **Two-Tab Simplification:** Reduced `SC05` from 4 mandatory simulation steps (`Email` → `Details` → `Questions` → `Submission`) to 2 freely switchable WAI-ARIA tabs (**KL3 Email** / **Jotform Self-Assessment**, BM: **E-mel KL3** / **Penilaian Kendiri Jotform**) with `KL3 Email` default, zero mandatory inputs/answers, and always-unlocked `Back` (`SC04`) and `Continue` (`SC06`). Narrowed `EmployeeSimStep` to `'email' | 'jotform'` with safe `sessionStorage` migration for legacy `'details'|'questions'|'handoff'` values.
- **Faithful Anonymized KL3 Email (`src/components/sc05/KL3EmailPreview.tsx`):** Recreated the original opened-Gmail message (white background, `#0000FF` table headers with white text and black borders, underlined bold headings, blue bold `IMMEDIATE ACTION REQUIRED`, stacked mobile tables with `0px` overflow) using generic `Talent Development` (`TD` avatar, `#3B7A24` AA-compliant green), `Dear Employee,`, `30 November 2026`, `Communication Training` (`18 August 2026`, deadline `2 December 2026`), and English email body preserved across ENG & BM modes.
- **Privacy Hard Rule (Owner Decision):** Excluded the real private Jotform URL (`mranti.jotform.com`) completely from source and `dist/`, rendering a safe non-navigating underlined blue link lookalike inside the email and a separate localized `"Preview Jotform Assessment"` (`"Lihat Contoh Penilaian Jotform"`) button outside the email body to open Tab 2.
- **Proposed Consistency Adaptation (Pending TD Sign-Off):** Unified the training name to **Communication Training** across the opening paragraph and course details (original email mixed BOMBA Training in paragraph 1 with Communication Training in subject/details). Preserved original `1 - 3 months*` table wording and historical sample dates.
- **Consolidated Read-Only Jotform + Supervisor Handoff (`src/components/sc05/JotformPreview.tsx`):** Retained verified MRANTI Jotform header, exact bilingual labels (`Tarikh Pembelajaran`), generic non-identifying sample fields, concise Internal vs. External field difference note (`if not listed above`), non-invented placeholder hints for Learning Objectives and Q1–Q3, neutral read-only `Yes | No` segmented options, approved `"Every change matters, whether big or small..."` banner, and concise Supervisor Handoff explanation (`penyelia terdekat` in BM). Preserved `SC06SupervisorSim.tsx` and all other scenes untouched.
- **Verification (Local Only — Not Deployed):** `typecheck` (`0` errors), `lint` (`0` errors), Vitest (`7 files / 20 tests passed`), `build` (`780ms`, `dist/` omits `SC03Bridge` and contains zero `mranti.jotform.com` or personal emails), Playwright E2E (`6/6 passed`, `LCP=148ms`, `CLS=0.0000`, `0` outbound requests), and 11-viewport (`320×568`–`1920×1080`) ENG/BM audit (`44/44` states with `0px` overflow, `0` console/page errors, `0` `axe-core` WCAG 2.0/2.1/2.2 AA violations).

## Lightweight Jotform Interaction Refinement (`SC05` Tab 2) — 2 December 2026
- **Design Principle:** *Email — Read. Jotform — Explore. Supervisor Evaluation — Continue.* Spec saved at `docs/superpowers/specs/2026-12-02-jotform-lightweight-interaction-design.md`.
- **Optional Ephemeral Interactivity (`JotformPreview.tsx` + `i18n.ts`):** Kept `KL3EmailPreview.tsx`, Employee Information, and Learning Objectives strictly read-only. Restored optional, temporary local-only (`useState`, never persisted to `sessionStorage`, zero validation/scoring/submission) exploration:
  - Top indicator updated to `"Interactive Preview · Nothing is saved or sent"` (`"Pratonton Interaktif · Tiada data disimpan atau dihantar"`).
  - Section 2 provides an optional `Internal Training | External Training` toggle (defaulting to Internal) so employees can see External Training's real conditional `if not listed above` field directly.
  - Question 1 displays the clearly badged Communication Training illustrative sample directly in the read-only box (no extra Show/Hide click needed).
  - Questions 2 & 3 support independent clickable `Yes | No` segmented buttons (`min-h-[44px]`, `aria-pressed`, subtle teal fill, `'select'` SFX; clicking active choice deselects) that immediately display equally respectful Communication Training `Yes` or `No` illustrative examples inside `Elaborate for the above.` with zero scroll jumps.
- **Verification (Local Only — Not Deployed):** `typecheck` (`0` errors), `lint` (`0` errors), Vitest (`7 files / 21 tests passed`, verifying independent selection, optional reveal, zero `sessionStorage` writes, and unlocked `Continue`), `build` (`706ms`), Playwright E2E (`6/6 passed`, `LCP=148ms`, `CLS=0.0000`), and desktop (`1366×768`) + mobile (`390×844`) interactive state audit (`0px` overflow, `0` `axe-core` WCAG 2.0/2.1/2.2 AA violations, `0` console errors).
