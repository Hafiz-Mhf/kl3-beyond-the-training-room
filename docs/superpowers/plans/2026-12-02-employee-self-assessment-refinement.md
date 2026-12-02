# Employee Self-Assessment Refinement (`SC05`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Simplify `SC05` (*Employee Self-Assessment*) from a mandatory 4-step simulation into two freely switchable, read-only preview tabs (**KL3 Email** and **Jotform Self-Assessment**) with a faithful anonymized Gmail recreation, consolidated read-only Jotform preview, and zero mandatory input or submission gating.

**Architecture:** Split `SC05EmployeeSim.tsx` into a thin WAI-ARIA `tablist` scene shell and two isolated presentation components (`src/components/sc05/KL3EmailPreview.tsx` and `src/components/sc05/JotformPreview.tsx`) so authentic Gmail styling (`#0000FF` table headers, black borders, white paper) never bleeds into the *Learning in Motion* theme. Narrow `EmployeeSimStep` to `'email' | 'jotform'` with unlocked `SC05 -> SC06` progression and safe `sessionStorage` migration while leaving `SC06SupervisorSim.tsx` and all other scenes untouched.

**Tech Stack:** React 19, TypeScript 6, Vite 8, Tailwind CSS 4, GSAP 3.15 (`@gsap/react`), Lucide React, Vitest 5, Testing Library, Playwright 1.65, `@axe-core/playwright`.

## Global Constraints

- Preserve active 6-scene click-driven flow (`SC01`, `SC02`, `SC04`, `SC05`, `SC06`, `SC07`), *Learning in Motion* light palette, MRANTI 30 Years branding, MRANTI Express train, and audio controls.
- **Privacy Hard Rule:** NEVER include `mranti.jotform.com` (real private Jotform URL) or personal names/emails (`@mranti.my` other than `noreply@mranti.my`) anywhere in `src/`, `public/`, or `dist/`.
- Keep recreated KL3 Email body in **English** in both `ENG` and `BM` modes; localize surrounding UI chrome into `ENG` & `BM` using **Penyelia** consistently for Supervisor in BM.
- Use **Communication Training** (`18 August 2026`, email date `30 November 2026`, deadline `2 December 2026`) consistently across `SC05`, and use non-invented placeholder hints for Learning Objectives and Q1–Q3 elaboration boxes.
- Do **not** alter `SC01`, `SC02`, `SC04`, `SC06SupervisorSim.tsx`, or `SC07`; do **not** push or deploy to production before owner review.

---

## File Map

- **Create:** `src/components/sc05/KL3EmailPreview.tsx` — Faithful opened-Gmail recreation with desktop tables & mobile stacked cards, anonymized `TD` sender, safe non-private link lookalike, and outside `"Preview Jotform Assessment"` CTA.
- **Create:** `src/components/sc05/JotformPreview.tsx` — Consolidated read-only Jotform preview matching `references/source/` screenshots + concise Supervisor Handoff banner.
- **Create:** `tests/unit/sc05EmployeePreview.test.tsx` — Focused unit tests for 2-tab switching, email fidelity, privacy, BM chrome + EN email rule, and unlocked `Continue`.
- **Modify:** `src/state/experienceTypes.ts`, `src/state/experienceReducer.ts`, `src/state/experienceStorage.ts` — Simplify `EmployeeSimStep` to `'email' | 'jotform'`, add `SET_EMPLOYEE_TAB`, remove SC05 gating, migrate stale `sessionStorage` values.
- **Modify:** `src/content/fictionalFixture.ts`, `src/content/i18n.ts` — Add `COMMUNICATION_SAMPLE`, update `sc05` bilingual strings, preserve `SC06` fixture strings cleanly.
- **Modify:** `src/scenes/SC05EmployeeSim.tsx` — Thin accessible two-tab scene shell.
- **Modify:** `tests/unit/experienceReducer.test.ts`, `tests/unit/fictionalFixture.test.ts`, `tests/unit/sc06EmployeeSim.test.tsx`, `tests/e2e/poc.spec.ts`, `tests/e2e/qa-audit.spec.ts`.
- **Modify Docs:** `storyboard.md`, `content.md`, `workflow.md`, `current-context.md`, `decision-log.md`.

---

### Task 1: Capture Before-State `SC05` Screenshots (Baseline Evidence)

**Files:**
- Artifact output (untracked in `quality-audit/sc05-refinement/before/`): `sc05-before-desktop-email.png`, `sc05-before-desktop-questions.png`, `sc05-before-mobile-email.png`

- [ ] **Step 1: Build current baseline and capture before screenshots**

Run a one-shot Playwright script against `vite preview` (`127.0.0.1:4173`) to capture desktop (`1366×768`) and mobile (`390×844`) screenshots of the existing 4-step `SC05` scene into `quality-audit/sc05-refinement/before/` so Deliverable #2 (before-and-after comparison) has authentic evidence.

- [ ] **Step 2: Verify before screenshots exist**

Confirm the 3 PNGs exist in `quality-audit/sc05-refinement/before/` with non-zero byte sizes.

---

### Task 2: Simplify Employee State (`email | jotform`) & Remove Mandatory Gating

**Files:**
- Modify: `src/state/experienceTypes.ts:5,38-54`
- Modify: `src/state/experienceReducer.ts:10-169`
- Modify: `src/state/experienceStorage.ts:25-75`
- Test: `tests/unit/experienceReducer.test.ts`

**Interfaces:**
- Produces:
  - `export type EmployeeSimStep = 'email' | 'jotform';`
  - Action `{ type: 'SET_EMPLOYEE_TAB'; payload: EmployeeSimStep }`
  - `experienceReducer` transitions `SC04 -> SC05` (`employeeStep: 'email'`), `SC05 -> SC06` directly on `NEXT` (from either tab, zero gating), `SC05 -> SC04` directly on `BACK`, `SC06 (notification) -> SC05` (`employeeStep: 'email'`) on `BACK`.
  - `loadExperienceState()` remaps stale `'details' | 'questions' | 'handoff'` to `'jotform'`.

- [ ] **Step 1: Update `tests/unit/experienceReducer.test.ts` to assert unlocked 2-tab SC05 flow and stale storage migration**

Add/update tests covering:
- `SC04 -> NEXT -> SC05` defaults to `employeeStep: 'email'`.
- `SET_EMPLOYEE_TAB` switches cleanly `'email' <-> 'jotform'`.
- `NEXT` from `SC05` (`'email'` OR `'jotform'`, with `q2Answer: null, q3Answer: null`) goes straight to `SC06` (`supervisorStep: 'notification'`).
- `BACK` from `SC05` (even on `'jotform'`) returns directly to `SC04`.
- `BACK` from `SC06` (`'notification'`) returns to `SC05` (`employeeStep: 'email'`).
- `loadExperienceState()` remaps stale `employeeStep: 'questions'` to `'jotform'`.

- [ ] **Step 2: Run unit test to verify failure before implementation**

Run: `npx vitest run tests/unit/experienceReducer.test.ts`  
Expected: FAIL because `SET_EMPLOYEE_TAB` and unlocked `SC05 -> SC06` are not implemented yet.

- [ ] **Step 3: Implement state updates in `experienceTypes.ts`, `experienceReducer.ts`, and `experienceStorage.ts`**

```ts
// src/state/experienceTypes.ts
export type EmployeeSimStep = 'email' | 'jotform';
// Add to ExperienceAction union:
| { type: 'SET_EMPLOYEE_TAB'; payload: EmployeeSimStep }
```

```ts
// src/state/experienceReducer.ts (key cases)
case 'SET_EMPLOYEE_TAB':
  return { ...state, employeeStep: action.payload };

// Inside NEXT:
if (state.sceneId === 'SC04') {
  return {
    ...state,
    sceneId: 'SC05',
    employeeStep: 'email',
    navigationCount: state.navigationCount + 1,
  };
}
if (state.sceneId === 'SC05') {
  return {
    ...state,
    sceneId: 'SC06',
    supervisorStep: 'notification',
    navigationCount: state.navigationCount + 1,
  };
}

// Inside BACK:
if (state.sceneId === 'SC05') {
  return { ...state, sceneId: 'SC04', navigationCount: state.navigationCount + 1 };
}
if (state.sceneId === 'SC06') {
  const idx = SUPERVISOR_ORDER.indexOf(state.supervisorStep);
  const prevSub = SUPERVISOR_ORDER[idx - 1];
  if (prevSub) {
    return { ...state, supervisorStep: prevSub, navigationCount: state.navigationCount + 1 };
  }
  return {
    ...state,
    sceneId: 'SC05',
    employeeStep: 'email',
    navigationCount: state.navigationCount + 1,
  };
}
```

```ts
// src/state/experienceStorage.ts
const VALID_EMPLOYEE_STEPS: readonly EmployeeSimStep[] = ['email', 'jotform'];
const LEGACY_JOTFORM_STEPS = new Set(['details', 'questions', 'handoff']);
const employeeStep: EmployeeSimStep = VALID_EMPLOYEE_STEPS.includes(
  parsed.employeeStep as EmployeeSimStep,
)
  ? (parsed.employeeStep as EmployeeSimStep)
  : LEGACY_JOTFORM_STEPS.has(String(parsed.employeeStep))
    ? 'jotform'
    : initialExperienceState.employeeStep;
```

- [ ] **Step 4: Run reducer tests to verify pass**

Run: `npx vitest run tests/unit/experienceReducer.test.ts`  
Expected: PASS (all tests green).

- [ ] **Step 5: Commit Task 2**

```bash
git add src/state/experienceTypes.ts src/state/experienceReducer.ts src/state/experienceStorage.ts tests/unit/experienceReducer.test.ts
git commit -m "refactor(state): simplify SC05 employeeStep to email/jotform tabs"
```

---

### Task 3: Add `COMMUNICATION_SAMPLE` & Update Bilingual `sc05` Copy in `i18n.ts`

**Files:**
- Modify: `src/content/fictionalFixture.ts`
- Modify: `src/content/i18n.ts`
- Modify: `src/content/scenes.ts` (`SC05.title = 'Employee Self-Assessment'`)
- Test: `tests/unit/fictionalFixture.test.ts`

**Interfaces:**
- Produces:
  - `COMMUNICATION_SAMPLE` in `src/content/fictionalFixture.ts` (`courseName: 'Communication Training'`, `trainingDateDisplay: '18 August 2026'`, `trainingDateInput: '08-18-2026'`, `emailDate: '30 November 2026'`, `deadlineDate: '2 December 2026'`, `department: 'Sample Department'`, `supervisorLabel: 'Immediate Supervisor'`, `safeLinkText: 'Official KL3 Self-Assessment Jotform Link (provided in your email)'`).
  - Updated `LocalizedCopy['sc05']` with `tabs`, `emailRefBadge`, `previewJotformCta`, `jotformRefBadge`, `jotformReadOnlyNote`, section headings (`secEmployee`, `secTraining`, `secObjectives`, `secQuestions`), `externalDiffNote`, `objectivesPlaceholder`, `q1Placeholder`, `q2Placeholder`, `q3Placeholder`, `handoffTitle`, `handoffBody`, plus preserved `q1Sample`/`elaborations`/`branchLabel`/`yesNoWord` consumed by untouched `SC06SupervisorSim.tsx`.

- [ ] **Step 1: Update `src/content/fictionalFixture.ts`, `src/content/scenes.ts`, and `src/content/i18n.ts`**

Add `COMMUNICATION_SAMPLE` (zero personal emails/names, zero `mranti.jotform.com`) and update `sc05` copy in both `en` and `ms` matching Sections 5, 6, 7.2, 7.5, 8.5, 8.6, 8.7, and 12 of the spec verbatim.

- [ ] **Step 2: Run fixture & privacy unit tests**

Run: `npx vitest run tests/unit/fictionalFixture.test.ts`  
Expected: PASS (0 private Jotform URLs, 0 personal `@mranti.my` emails).

- [ ] **Step 3: Commit Task 3**

```bash
git add src/content/fictionalFixture.ts src/content/scenes.ts src/content/i18n.ts tests/unit/fictionalFixture.test.ts
git commit -m "content(sc05): add Communication Training sample & 2-tab bilingual copy"
```

---

### Task 4: Create `KL3EmailPreview.tsx` (Section 01 — Faithful Opened-Gmail Recreation)

**Files:**
- Create: `src/components/sc05/KL3EmailPreview.tsx`

**Interfaces:**
- Consumes: `COMMUNICATION_SAMPLE` (`fictionalFixture.ts`), `getCopy(locale).sc05` (`i18n.ts`), `Locale` (`experienceTypes.ts`).
- Produces: `export function KL3EmailPreview({ locale, onPreviewJotform }: KL3EmailPreviewProps)`

- [ ] **Step 1: Create `src/components/sc05/KL3EmailPreview.tsx`**

Implement:
- Outer *Learning in Motion* reference strip (`Sample Email · For Reference Only` / `Contoh E-mel · Untuk Rujukan Sahaja`).
- Authentic opened-Gmail white container (`bg-white text-[#111111] font-[Arial,Helvetica,sans-serif]`) with zero Gemini/Remind/Inbox/Reply chrome:
  - Subject: `Kirkpatrick Level 3 Application - Self Assessment for Communication Training`
  - Header row: circular `TD` avatar (`#4E8D2F` / clean Gmail initial circle), **Talent Development**, `to Employee`, right-aligned date `30 November 2026`.
  - Complete original English body paragraphs in exact sequence, bold phrases, underlined bold headings (`Kirkpatrick Level 3 (KL3) in Practice`, `KL3 Assessment via Jotform`), blue bold `#0000FF` `IMMEDIATE ACTION REQUIRED`.
  - **Table 01** (`Evaluation Window` | `Application Areas to Observe`) & **Table 02** (`Step` | `Action By` | `Action Required`) rendered as authentic `#0000FF` blue-header, white-text, black-bordered (`border-black`) HTML tables on `sm:` (`>= 640px`) and clean black-bordered stacked vertical sections with `#0000FF` header bars on mobile (`< 640px`) — preserving every bullet and numbered item with `0px` horizontal overflow.
  - Safe non-navigating blue underlined link lookalike (`Jotform Link:` + `<span className="text-[#1155CC] underline decoration-[#1155CC] break-words">Official KL3 Self-Assessment Jotform Link (provided in your email)</span>`).
  - Closing signature (`Best regards,` / **Talent Development** / `Human Resource Division`).
- Outside the email paper container: localized action bar with prominent `"Preview Jotform Assessment"` (`"Lihat Contoh Penilaian Jotform"`) button invoking `onPreviewJotform()`.

- [ ] **Step 2: Typecheck `KL3EmailPreview.tsx`**

Run: `npm run typecheck` (once Tasks 5 & 6 wire it up, or check cleanly after Task 6).

---

### Task 5: Create `JotformPreview.tsx` (Section 02 — Consolidated Read-Only Jotform + Supervisor Handoff)

**Files:**
- Create: `src/components/sc05/JotformPreview.tsx`

**Interfaces:**
- Consumes: `mrantiLogo` (`src/assets/brand/mranti-logo.png`), `COMMUNICATION_SAMPLE`, `FICTIONAL_EMPLOYEE`, `JOTFORM_COPY` (`fictionalFixture.ts`), `getCopy(locale).sc05` (`i18n.ts`).
- Produces: `export function JotformPreview({ locale }: JotformPreviewProps)`

- [ ] **Step 1: Create `src/components/sc05/JotformPreview.tsx`**

Implement:
- Outer localized reference strip (`Read-Only Form Preview · No Input Required` / `Pratonton Borang Baca Sahaja · Tiada Input Diperlukan`).
- Consolidated single-page Jotform card styled faithfully like the real MRANTI Jotform (`bg-[#F7F9FC]` subtle header band with `MRANTI 30 Years` mark + white form sheet):
  - Title: `Level 3 Kirkpatrick Self Evaluation Form` / `Borang penilaian Kirkpatrick Tahap 3`.
  - **1. Employee Information** (2-col on `sm:+`, 1-col on mobile): `DEMO001`, `Sample Employee`, `employee@example.com`, `Sample Department`, `Immediate Supervisor`, `supervisor@example.com` with original bilingual Jotform labels and read-only boxes.
  - **2. Training Information**: `Training Type / Jenis Kursus` (`Internal Training / External Training`), `Date of internal/external training / Tarikh Pembelajaran` (`08-18-2026 · 18 August 2026`), `Learning Programme / Program Pembelajaran` (`Communication Training`), plus a concise read-only note highlighting the single External Training difference (`if not listed above` optional field).
  - **3. Learning Objectives**: `Learning Objectives / Objektif Pembelajaran` with clean non-invented placeholder hint (`Copied from your KL3 invitation email, where applicable`).
  - **4. Self-Assessment Questions**:
    - Stakeholder-approved encouragement banner (`Every change matters, whether big or small...` in ENG & BM).
    - **Q1** verbatim + non-invented read-only guidance placeholder box.
    - **Q2** verbatim + neutral read-only Jotform-style `Yes | No` segmented display (not interactive, neither pre-selected) + `Elaborate for the above.` read-only placeholder box.
    - **Q3** verbatim + neutral read-only Jotform-style `Yes | No` segmented display + `Elaborate for the above.` read-only placeholder box.
- Below the Jotform card: concise localized **Supervisor Handoff** info banner (`Once you submit your self-assessment through the actual Jotform, it will be forwarded to your immediate supervisor for evaluation.` / BM equivalent with `penyelia terdekat`).

---

### Task 6: Refactor `SC05EmployeeSim.tsx` & Add Comprehensive Unit Tests

**Files:**
- Modify: `src/scenes/SC05EmployeeSim.tsx`
- Create: `tests/unit/sc05EmployeePreview.test.tsx`
- Modify: `tests/unit/sc06EmployeeSim.test.tsx`

- [ ] **Step 1: Refactor `src/scenes/SC05EmployeeSim.tsx`**

Implement thin accessible scene shell:
- `KineticHeading` (`Employee Self-Assessment` / `Penilaian Kendiri Staf`) + updated single-paragraph intro (`copy.subtitle`).
- WAI-ARIA `role="tablist"` segmented switcher (`KL3 Email` | `Jotform Self-Assessment`) with `role="tab"`, `aria-selected`, `aria-controls`, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard switching, `min-h-[44px]` touch targets, and smooth scroll-to-top of the panel container on tab switch (respecting `prefers-reduced-motion`).
- `role="tabpanel"` rendering `<KL3EmailPreview>` or `<JotformPreview>` with lightweight GSAP fade/slide entrance (skipped under reduced motion).
- Always-unlocked `<NavigationBar showBack onBack={BACK} primaryLabel={continue} onPrimary={NEXT} />`.

- [ ] **Step 2: Create `tests/unit/sc05EmployeePreview.test.tsx` and update `tests/unit/sc06EmployeeSim.test.tsx`**

Verify:
- Default tab is `KL3 Email`; complete anonymized email text renders (Table 01, Table 02, `Communication Training`, `18 August 2026`, `30 November 2026`, `2 December 2026`, `Talent Development`); zero `mranti.jotform.com`; zero personal names/emails.
- Clicking `Preview Jotform Assessment` switches cleanly to `Jotform Self-Assessment` tab showing Employee/Training info, all 3 verbatim questions, neutral read-only `Yes`/`No`, approved `"Every change matters..."` message, and Supervisor Handoff text.
- Switching to `BM` keeps email body in English while translating heading, tabs, reference badges, preview CTA, encouragement banner, and Supervisor Handoff (using `penyelia`).
- Clicking `Continue` directly from `KL3 Email` advances straight to `SC06` without opening Tab 2 or clicking any form fields.
- Full 6-scene ENG & BM journey in `sc06EmployeeSim.test.tsx` passes cleanly (`SC06SupervisorSim` untouched).

- [ ] **Step 3: Run typecheck, lint, and full Vitest suite**

Run: `npm run typecheck && npm run lint && npm test` (PowerShell chained)  
Expected: `0` TS errors, `0` ESLint errors, all 7 unit test files passing.

- [ ] **Step 4: Commit Tasks 4–6**

```bash
git add src/components/sc05/ src/scenes/SC05EmployeeSim.tsx tests/unit/sc05EmployeePreview.test.tsx tests/unit/sc06EmployeeSim.test.tsx
git commit -m "feat(sc05): replace 4-step sim with two-tab KL3 Email & read-only Jotform"
```

---

### Task 7: Update E2E Suite, Build, Run 11-Viewport Responsive + `axe-core` Audit & Capture After Screenshots

**Files:**
- Modify: `tests/e2e/poc.spec.ts`
- Modify: `tests/e2e/qa-audit.spec.ts`
- Artifact output (untracked in `quality-audit/sc05-refinement/after/`): desktop, mobile, and full-page email screenshots + JSON responsive report

- [ ] **Step 1: Update `tests/e2e/poc.spec.ts` and `tests/e2e/qa-audit.spec.ts`**

Update the `SC05` assertions in both E2E files to test the 2-tab `KL3 Email` + `Jotform Self-Assessment` flow, free tab switching, `Preview Jotform Assessment`, unlocked `Continue` → `SC06`, ENG & BM parity, and strict `dist/` privacy check (`not.toMatch(/mranti\.jotform\.com/i)`).

- [ ] **Step 2: Run full production build & Playwright E2E suite**

Run: `npm run build` then `npm run test:e2e`  
Expected: Production build succeeds cleanly; `6/6` Playwright E2E specs pass with `0` console errors, `0` outbound requests, `0` axe-core violations.

- [ ] **Step 3: Run dedicated 11-viewport ENG + BM responsive & `axe-core` verification script + capture after screenshots**

Test all 11 required viewports (`320×568`, `360×640`, `375×667`, `390×844`, `412×915`, `430×932`, `768×1024`, `1024×768`, `1366×768`, `1440×900`, `1920×1080`) across both tabs in `ENG` and `BM` (44 states total), verifying:
- `0px` horizontal overflow (`scrollWidth <= clientWidth`)
- `0` console/page errors
- `0` `axe-core` WCAG 2.0/2.1/2.2 AA violations
- `0` `mranti.jotform.com` strings in DOM or `dist/`
- Free switching between tabs and unlocked `Continue`
- Capture desktop (`1366×768`) screenshots of both tabs, full-page email screenshot, and mobile (`390×844`) screenshots of both tabs into `quality-audit/sc05-refinement/after/`, then visually inspect them via `read_file`.

- [ ] **Step 4: Commit E2E updates**

```bash
git add tests/e2e/poc.spec.ts tests/e2e/qa-audit.spec.ts
git commit -m "test(e2e): update Playwright acceptance & QA suites for two-tab SC05"
```

---

### Task 8: Update MasterPlan Documentation & Present Review Deliverables (No Deploy)

**Files:**
- Modify: `storyboard.md`, `content.md`, `workflow.md`, `current-context.md`, `decision-log.md`

- [ ] **Step 1: Update MasterPlan docs accurately**

Record the simplified two-tab `SC05` flow (`KL3 Email` + read-only `Jotform Self-Assessment`), intentional `Communication Training` consistency adaptation (pending TD confirmation), privacy exclusion of the real Jotform URL, and exact verification metrics in `storyboard.md`, `content.md`, `workflow.md`, `current-context.md`, and `decision-log.md`.

- [ ] **Step 2: Final clean verification & local commit (DO NOT push/deploy)**

Verify `git status --short` is clean (only untracked `quality-audit/` ignored by `.gitignore`), run final `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, commit doc updates locally, and present all 13 required deliverables clearly for owner review.
