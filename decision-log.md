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
