# MRANTI KL3 Interactive Experience — Three-Scene POC Design Spec

**Date:** 2026-11-27  
**Project:** Beyond the Training Room (MRANTI Kirkpatrick Level 3 Interactive Experience)  
**Scope:** Local Technical Proof of Concept — SC01, SC03, SC06  
**Status:** Approved for implementation planning  

---

## 1. Objective & Scope Boundary

Deliver a runnable, locally verified three-scene technical proof of concept (**SC01**, **SC03**, **SC06**) that validates the production-intended architecture, visual craft, accessibility, performance, and authentic workflow simulation before expanding to all eight scenes.

### In Scope
- Local Vite + React + strict TypeScript SPA serving a clearly labelled prototype route (`Prototype · 3 of 3 scenes`).
- Reusable production-intended shell (`SceneShell`, header, progress indicator, navigation, audio controls, focus management, reduced-motion handling).
- Finite state machine via React Context + `useReducer` designed to scale to all 8 scenes (`SC01`–`SC08`).
- Three interactive scenes:
  - **SC01 — Beyond the Training Room** (Hero + luminous SVG/GSAP portal).
  - **SC03 — Why KL3 Matters** (Interactive Training-to-Workplace SVG/GSAP bridge + KL3 definition).
  - **SC06 — Employee POV** (Simulated Talent Development email, fictional details, Internal/External branch, 3 bilingual Jotform questions with equal Yes/No treatment, conceptual local handoff).
- Zero-license Web Audio API synthesized UI sound effects (off by default) plus a clean drop-in local music adapter for future owner-supplied music.
- Automated verification suite (typecheck, lint, unit tests, Playwright e2e, axe-core accessibility, privacy/network isolation, production build, Lighthouse).

### Out of Scope
- Scenes SC02, SC04, SC05, SC07, SC08 (deferred until post-POC owner review).
- Backend, database, analytics, real form submission, real email sending, live Jotform embed/links.
- Public deployment, hosting setup, paid purchases, or third-party creative libraries (`Rive`, `Three.js`, `Howler.js`, `ScrollTrigger`).
- Publishing or importing raw files from `references/`.

---

## 2. Visual System & Brand Handling

- **Direction:** Cinematic Corporate Futurism (`design.md`, `references/storyboards/balanced-eight-scene.png`).
- **Color Tokens:**
  - Background Navy: `#06112E`
  - Elevated Surface: `#0B1D45`
  - Primary Accent: `#2563EB`
  - Cyan Glow Accent: `#22D3EE`
  - Primary Text: `#F8FAFC`
  - Muted Text: `#A8BDD9`
  - Functional States: Success `#22C55E`, Attention `#FBBF24`, Error `#EF4444` (always paired with text/icon; never color-only).
  - Form Simulation Surface (SC06): Clean white (`#FFFFFF`) card with subtle slate borders (`#CBD5E1`) and dark ink (`#0F172A`) inside the dark shell so it feels immediately familiar as the real Jotform/email experience.
- **Typography:** Self-hosted `Space Grotesk` (display headings) and `Inter` (UI/body) bundled via `@fontsource/space-grotesk` and `@fontsource/inter` (OFL/MIT licenses, zero runtime CDN calls).
  - Desktop: Hero `64–80px`, Scene heading `36–48px`, Body `18px`.
  - Mobile: Hero `36–44px`, Scene heading `26–32px`, Body `16px`.
- **Brand Assets (`src/assets/` allowlist only):**
  - Copy approved `assets/brand/mranti-logo.png` (`799x187`, royal blue "MRANTI 30 Years") and `assets/brand/tagline.png` into `src/assets/brand/`.
  - **Logo Contrast Treatment:** Render `mranti-logo.png` inside a clean frosted/white pill container in the header (matching `assets/banner/static-fallback.png`) so the royal blue logo meets WCAG AA contrast against `#06112E`.
- **Spacing & Ergonomics:** 4/8/16/24/32/48px scale, `16px` card radius, `12px` button radius, minimum `44x44px` interactive touch targets, zero horizontal overflow from `320px` mobile to `1366x768+` desktop.

---

## 3. Architecture & Directory Structure

```text
src/
  assets/
    brand/            # Allowlisted copies of mranti-logo.png and tagline.png
    audio/            # Reserved drop-in folder for future owner-supplied music
  audio/
    audioEngine.ts    # Web Audio API synthesized SFX + HTML5 Audio music slot
  components/
    SceneShell.tsx    # Shared header, progress, main landmark, footer nav
    ProgressBar.tsx   # Prototype 3-segment indicator backed by scene config
    AudioControls.tsx # Independent SFX and Music toggles (off by default)
    NavigationBar.tsx # Back + primary CTA controls with transition guard
  content/
    scenes.ts         # Ordered scene registry (POC subset of 8-scene union)
    fictionalFixture.ts # Fixed fictional employee/supervisor + BOMBA sample + Yes/No text
  scenes/
    SC01Portal.tsx
    SC03Bridge.tsx
    SC06EmployeeSim.tsx
  state/
    experienceTypes.ts
    experienceReducer.ts
    ExperienceContext.tsx
  styles/
    tokens.css        # Design tokens, focus rings, reduced-motion utilities
    index.css         # Tailwind entry + base rules
  App.tsx
  main.tsx
tests/
  unit/               # Vitest + React Testing Library (reducer, components, fixture privacy)
  e2e/                # Playwright + @axe-core/playwright (flow, branches, a11y, network, viewports)
```

---

## 4. State Model & Interaction Guards

Managed by `experienceReducer` in `ExperienceContext`:

```ts
export type SceneId = 'SC01' | 'SC03' | 'SC06';
export type Sc06Step = 'email' | 'details' | 'questions' | 'handoff';
export type TrainingType = 'internal' | 'external';
export type BinaryChoice = 'yes' | 'no' | null;

export interface ExperienceState {
  sceneId: SceneId;
  sc03BridgeConnected: boolean;
  sc06Step: Sc06Step;
  trainingType: TrainingType;
  q2Answer: BinaryChoice;
  q3Answer: BinaryChoice;
  isTransitioning: boolean;
  audio: {
    sfxEnabled: boolean;
    musicEnabled: boolean;
    musicAvailable: boolean;
  };
}
```

### Reducer Actions & Rules
- `NEXT` / `BACK`: Blocked while `isTransitioning === true` (prevents double-click skips).
- `BACK`: Preserves `sc03BridgeConnected`, `trainingType`, `q2Answer`, and `q3Answer`. Inside SC06, steps back through `handoff -> questions -> details -> email -> SC03`.
- `INTERACT_BRIDGE`: Sets `sc03BridgeConnected = true` and unlocks `Continue` on SC03.
- `SET_TRAINING_TYPE`: Switches `'internal' | 'external'` inside SC06 details step.
- `SET_ANSWER`: Sets `q2Answer` or `q3Answer` (`'yes' | 'no'`).
- `REPLAY`: Resets scene to `'SC01'`, `sc03BridgeConnected = false`, `sc06Step = 'email'`, `trainingType = 'internal'`, `q2Answer = null`, `q3Answer = null`. Preserves user audio toggle preferences.
- `SET_AUDIO`: Independently toggles `sfxEnabled` or `musicEnabled`.

### Motion & Accessibility Rules
- All GSAP timelines run inside `@gsap/react` (`useGSAP`) with automatic unmount cleanup.
- Respect `prefers-reduced-motion: reduce`: skip spatial/path animations and use instant state or subtle opacity fade (`<=150ms`).
- On scene or SC06 step change, move programmatic focus to the active scene/step heading (`tabIndex={-1}`) so keyboard and screen-reader users land cleanly at the top of new content.
- Motion budgets: feedback `100–150ms`, cards `150–250ms`, reveals `200–350ms`, scene transitions `350–600ms`, signature portal/bridge effects `600–1000ms`. No decorative timers that block interaction.

---

## 5. Audio Engine Design

- **Default State:** Both SFX and Music start **OFF** (`false`).
- **SFX (`Web Audio API`):** Pure synthesized subtle tones generated lazily on first user gesture when SFX is enabled (soft click, luminous harmonic chord on SC03 bridge connect, gentle tap on Yes/No select, warm chime on SC06 handoff). Zero external files, zero licensing dependencies.
- **Music Slot:** Clean `HTMLAudioElement` wrapper looking for an optional local track in `src/assets/audio/`. When no track is bundled, the Music toggle displays an accessible status (`Music track not added yet`) and remains safe/no-op until the owner drops in an approved audio file later.

---

## 6. Scene Specifications

### SC01 — Beyond the Training Room
- **Objective:** Set context and invite immediate entry.
- **Copy (<40 words):**
  - Eyebrow: `ACT I · DISCOVER`
  - Headline: `Beyond the Training Room`
  - Lead: `Learning doesn't end when training does. Discover how your training translates into real workplace impact.`
- **Visual:** Responsive layered SVG + GSAP luminous portal (concentric glowing light arches, perspective floor grid, soft cyan radial illumination). Static crisp frame under `prefers-reduced-motion`.
- **Interaction:** `Begin Your Journey` CTA available immediately (zero forced wait). Click triggers short portal pulse + transitions to SC03.

### SC03 — Why KL3 Matters
- **Objective:** Explain Kirkpatrick Level 3 through an interactive bridge metaphor.
- **Copy (<40 words):**
  - Eyebrow: `ACT I · DISCOVER`
  - Headline: `From knowledge to action.`
  - Definition (revealed on connect): `Kirkpatrick Level 3 (KL3) evaluates how you apply knowledge and skills gained from training in your daily work.`
- **Visual:** Two elevated SVG platforms — **Training (Knowledge)** on the left and **Workplace (Behaviour)** on the right — separated by a dark gap.
- **Interaction:**
  - Before connect: Primary button `Connect Learning to Work`.
  - On click: GSAP draws glowing cyan energy bridge + light pulse across the gap (`~800ms`, instant under reduced motion), reveals KL3 definition card (`aria-live="polite"`), and switches primary CTA to `Continue` (to SC06).
  - `Back` returns to SC01; returning to SC03 retains the connected bridge state.

### SC06 — Employee POV Simulator
- **Objective:** Walk employees through the real self-assessment workflow safely using fictional data and zero mandatory typing.
- **Container Chrome:** Clean white card UI inside the dark shell with persistent header badge `Interactive Simulation · Fictional Data` and a 4-step sub-indicator (`1. Email`, `2. Details & Training`, `3. Three Questions`, `4. Handoff`).
- **Fixed Fictional Fixture (`fictionalFixture.ts`):**
  - Employee ID: `DEMO001`
  - Full Name: `Sample Employee`
  - Employee Email: `employee@example.com`
  - Division: `Sample Division`
  - Direct Supervisor's Name: `Sample Supervisor`
  - Direct Supervisor's Email: `supervisor@example.com`
  - Training Example: `BOMBA Training` (11–13 August 2026; historical example only, no expired deadline).
- **Substep 1 — Simulated Email (`email`):**
  - Displays a clean simulated Talent Development invitation summarizing BOMBA Training objectives, the `1–3 months` evaluation window (up to 6 months for complex training), and the Jotform login/signup reminder.
  - Primary action: `Open Simulated Form` (local state transition only; zero external URL).
- **Substep 2 — Details & Training Branch (`details`):**
  - Form header: `Level 3 Kirkpatrick Self Evaluation Form` / `Borang penilaian Kirkpatrick Tahap 3`.
  - Pre-filled read-only Page 1 fields with exact bilingual labels (`Employee ID / Nombor ID Pekerja *`, `Full Name / Nama Penuh *`, `Your Email Address / Alamat Emel Anda *`, `Division / Divisyen *`, `Direct Supervisor's Name / Nama Penyelia Anda *`, `Direct Supervisor's Email Address / Alamat Emel Penyelia Anda *`).
  - Interactive `Training Type / Jenis Kursus *` selector (`Internal Training` vs `External Training`):
    - **Internal Training:** Shows `Date of internal training / Tarikh Pembelajaran *`, `Internal Learning Programme / Program Pembelajaran *`, `Learning Objectives / Objektif Pembelajaran *`.
    - **External Training:** Shows `Date of external training / Tarikh Pembelajaran *`, `External Learning Programme / Program Pembelajaran *`, optional `if not listed above`, `Learning Objectives / Objektif Pembelajaran *`.
    - *(Note: Fixes the minor Malay typo `Pembelanjaran` -> `Pembelajaran` from the source screenshot while keeping authentic bilingual labels.)*
  - Primary action: `Next`.
- **Substep 3 — Three Questions (`questions`):**
  - **Q1 (EN only, matching source):** `1. What are the knowledge/skills/competencies that you have gained from the learning programme. *` — pre-filled with sample BOMBA reflection (`"I learned fire safety principles, evacuation procedures, and how to identify workplace fire hazards."`).
  - **Q2 (EN/BM):** `2. Have you demonstrated the knowledge and skills gained from the learning programme? / Adakah anda mengaplikasikan pengetahuan dan kemahiran yang dipelajari daripada program pembelajaran ini? *`
    - Interactive segmented `Yes` / `No` buttons.
    - Required `Elaborate for the above. *` preview box dynamically populates an equally respectful, practical sample response:
      - **Yes:** `"I reviewed our floor evacuation plan and briefed teammates on emergency assembly steps."`
      - **No:** `"I have not yet had a scheduled safety drill or operational opportunity to apply these steps; I plan to participate in the next quarterly briefing."`
  - **Q3 (EN/BM):** `3. Has the learning programme helped improve your job performance? / Adakah program pembelajaran ini membantu meningkatkan prestasi kerja anda? *`
    - Interactive segmented `Yes` / `No` buttons.
    - Required `Elaborate for the above. *` preview box dynamically populates an equally respectful sample response:
      - **Yes:** `"I can spot potential fire hazards more confidently during routine workplace checks."`
      - **No:** `"I have not yet observed a measurable change in my daily job performance because my current tasks have not required fire-safety procedures yet."`
  - Helper note emphasizes honest reflection: selecting `No` is valid and supported.
  - Primary action: `Submit Simulation` (enabled once both Q2 and Q3 have a selection).
- **Substep 4 — Conceptual Local Handoff (`handoff`):**
  - Clear local confirmation banner: `Simulation Complete — No data was sent.`
  - Summarizes the user's selected training branch and Q2/Q3 choices, explains that in the real workflow the immediate supervisor receives an automated Jotform task notification to validate within 3 days, and reminds the employee to return to their official KL3 email to submit the actual form.
  - Actions: `Back` (to review/change choices) and `Replay Prototype` (resets to SC01).

---

## 7. Verification & Acceptance Criteria

All checks must be executed locally and reported with actual outputs before owner review:

1. **Static & Build:** `npm run typecheck`, `npm run lint`, `npm run build` pass with zero errors.
2. **Unit Tests (`Vitest` + RTL):**
   - Reducer state transitions, double-navigation guard, Back state preservation, Replay reset, audio toggles.
   - Fixture privacy test ensuring zero `mranti.jotform.com` URLs or real `@mranti.my` staff emails exist in `src/`.
3. **E2E & Visual Verification (`Playwright`):**
   - Full SC01 -> SC03 -> SC06 walkthrough via click AND keyboard-only (`Tab`, `Enter`, `Space`).
   - Both `Internal` and `External` training branches verified.
   - Both `Yes` and `No` answer paths on Q2 and Q3 verified with equal non-judgmental sample text.
   - `Back` retains state; `Replay` resets cleanly.
   - `320x568` mobile and `1366x768` desktop: zero horizontal overflow (`scrollWidth <= clientWidth`).
   - `prefers-reduced-motion: reduce` verified.
   - Network listener asserts **zero** outbound external HTTP requests (all fonts/assets local, zero form POSTs).
   - Built `dist/` text scan asserts zero private references or live URLs.
4. **Accessibility & Performance:**
   - `@axe-core/playwright` across SC01, SC03, and all SC06 substeps: **0 serious/critical** WCAG 2.2 AA violations.
   - Lighthouse run on local production preview (`npm run preview`): target Performance `>=90`, Accessibility `>=95`, LCP `<=2.5s`, CLS `<=0.1`.
5. **Documentation Update:** Update `current-context.md` and `decision-log.md` after POC completion, and stop for owner review before building the remaining 5 scenes.

