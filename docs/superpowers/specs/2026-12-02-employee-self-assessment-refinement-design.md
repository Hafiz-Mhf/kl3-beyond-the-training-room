# Employee Self-Assessment Refinement (`SC05`) — Design Specification

**Date:** 2026-12-02  
**Status:** Approved (2026-12-02)  
**Scope:** Scene `SC05` (`Employee Self-Assessment`) only — preserves existing 6-scene active flow, *Learning in Motion* theme, and all unrelated scenes (`SC01`, `SC02`, `SC04`, `SC06`, `SC07`).

---

## 1. Intent & Why

Stakeholders like the visual quality of the current `SC05` Employee Self-Assessment scene, but found the 4-step interactive form simulation (`1. Email` → `2. Employee & Training Details` → `3. Assessment Questions` → `4. Submission to Supervisor`) too heavy and high-friction for a quick guide.

The approved direction retains **both** essential parts of the employee experience — the KL3 invitation email and the Jotform self-assessment — while simplifying `SC05` into **two freely switchable, read-only preview sections** with zero mandatory interactions:

1. **Section 01 — KL3 Email** (`E-mel KL3`): Faithful opened-Gmail recreation of the complete original KL3 email (anonymized, private URL excluded).
2. **Section 02 — Jotform Self-Assessment** (`Penilaian Kendiri Jotform`): Consolidated, single-page read-only preview of the verified Jotform layout plus a concise Supervisor Handoff note.

Guiding principle: **Authentic content. Fewer steps. Clearer understanding. Better mobile experience.**

---

## 2. Owner Decisions & Non-Negotiable Constraints

1. **Private Jotform URL Exclusion (Privacy Hard Rule):**
   - Never display or bundle the real/private `mranti.jotform.com` URL anywhere in `src/`, `public/`, or `dist/`.
   - Keep existing unit and E2E privacy guards (`not.toMatch(/mranti\.jotform\.com/i)` and zero personal `@mranti.my` addresses) 100% strict.
   - Inside the recreated KL3 Email, render the Jotform link line as an authentic underlined blue link lookalike (non-navigating) with a generic reference label (`Official KL3 Self-Assessment Jotform Link (provided in your email)`).
   - Provide a clearly labelled localized button **outside** the email body (`Preview Jotform Assessment` / `Lihat Contoh Penilaian Jotform`) that switches directly to Section 02.
2. **Read-Only Jotform Field Treatment:**
   - Generic non-identifying values consistent with the email (`Sample Employee`, `Sample Department`, `Communication Training`, `18 August 2026`, `Immediate Supervisor`).
   - Non-invented placeholder hints for **Learning Objectives** (`Copied from your KL3 invitation email, where applicable`) and **Q1 / Q2 / Q3** response fields.
   - Retain all three verified official Jotform questions verbatim and display both **Yes** and **No** options neutrally in read-only Jotform-style segmented controls (no pre-selected bias, no mandatory selection, no form submission).
   - Present the Internal vs External training field difference concisely in a read-only callout (noting the optional `if not listed above` field for External Training) without duplicating the form or forcing a branch toggle.
3. **Training Name Consistency & Historical Dates (Documented Proposal):**
   - Original source email references BOMBA Training in the opening paragraph and Communication Training in the subject/course block. Use **Communication Training** (`18 August 2026`, email date `30 November 2026`, deadline `2 December 2026`) consistently across `SC05`, and log this as an intentional consistency adaptation for stakeholder sign-off.
4. **Language Behaviour:**
   - Keep the recreated KL3 Email body in **English** in both `ENG` and `BM` modes (representing the actual corporate email employees receive).
   - Translate all surrounding `SC05` chrome (heading, intro, tab labels, reference badges, preview CTA, encouragement banner, handoff explanation, Back/Continue buttons) into both `ENG` and `BM`, using **Penyelia** consistently for Supervisor in BM.
   - Preserve verified bilingual English/BM field labels inside the Jotform preview.
5. **Strict Scene Isolation:**
   - Do **not** alter `SC01`, `SC02`, `SC04`, `SC06` (`Supervisor Evaluation`), `SC07`, global *Learning in Motion* tokens, MRANTI branding, Metro Rail train, or audio/SFX controls.
   - Keep `SC06SupervisorSim.tsx` visually and functionally intact by preserving its existing display fixtures until `SC06` is reviewed separately.
   - Do **not** deploy to production until the revised local experience is reviewed and approved.

---

## 3. Architecture & Component Boundaries

Split `SC05EmployeeSim.tsx` into three focused, single-purpose units so authentic Gmail styling never bleeds into the *Learning in Motion* UI:

| Unit | Responsibility | Inputs / Dependencies |
| --- | --- | --- |
| `src/scenes/SC05EmployeeSim.tsx` | Thin scene shell: `KineticHeading` (`Employee Self-Assessment` / `Penilaian Kendiri Staf`), updated 3-month + eligibility intro, accessible `role="tablist"` 2-tab switcher (`KL3 Email` \| `Jotform Self-Assessment`), smooth top-of-panel scroll on tab switch (reduced-motion safe), and always-unlocked `NavigationBar` (`Back` → `SC04`, `Continue` → `SC06`). | `useExperience`, `getCopy`, `KL3EmailPreview`, `JotformPreview`, `NavigationBar`, `KineticHeading` |
| `src/components/sc05/KL3EmailPreview.tsx` | Isolated faithful Gmail-style email card: outer localized reference bar (`Sample Email · For Reference Only`), white email paper container, `TD` circular avatar, `Talent Development` → `Employee`, `30 November 2026`, exact subject, black system-sans body, underlined bold headings, pure `#0000FF` table headers with white bold centered text and `1px solid #000000` borders (stacked vertical bordered blocks on `<640px` mobile for `0px` overflow), blue bold `IMMEDIATE ACTION REQUIRED`, safe non-private blue link lookalike, closing signature, and outside `Preview Jotform Assessment` button calling `onPreviewJotform()`. | `locale`, `onPreviewJotform` |
| `src/components/sc05/JotformPreview.tsx` | Isolated read-only Jotform card: outer localized reference bar, MRANTI 30 Years header mark, `Level 3 Kirkpatrick Self Evaluation Form` / `Borang penilaian Kirkpatrick Tahap 3`, 4 visual form sections (1. Employee Information, 2. Training Information + concise Internal/External note, 3. Learning Objectives placeholder, 4. Self-Assessment Questions with approved `"Every change matters..."` banner + 3 exact verified questions + neutral read-only `Yes \| No` segments + non-invented placeholder hints), plus concise localized **Supervisor Handoff** explanation banner below the form card. | `locale` |

### State & Navigation Simplification (`src/state/`)
- Narrow `EmployeeSimStep` in `experienceTypes.ts` from `'email' | 'details' | 'questions' | 'handoff'` to `'email' | 'jotform'` (default `'email'`).
- Add action `{ type: 'SET_EMPLOYEE_TAB'; payload: EmployeeSimStep }` in `experienceReducer.ts` so tabs switch freely without locking or stepping through `NEXT`/`BACK`.
- Update `experienceReducer.ts`:
  - `NEXT` from `SC05` always transitions directly to `SC06` (`supervisorStep: 'notification'`), regardless of active tab and with zero answer gating.
  - `BACK` from `SC05` always returns directly to `SC04`.
  - `BACK` from `SC06` (`notification`) returns cleanly to `SC05` (`employeeStep: 'email'`).
  - Entering `SC05` from `SC04` resets `employeeStep` to `'email'` so the email is always the default section upon entry.
- Update `experienceStorage.ts`: safely remap any stale stored `'details' | 'questions' | 'handoff'` values to `'jotform'` so existing browser tabs never crash or break on reload.
- Retain `trainingType`, `q2Answer`, `q3Answer` defaults cleanly in state so untouched `SC06SupervisorSim.tsx` continues rendering without modification.

---

## 4. Visual & Responsive Design Rules

### Section 01 — KL3 Email (`KL3EmailPreview`)
- **Desktop / Tablet (`>= 640px`):** Centered readable paper container (`max-w-4xl`), exact two-column Table 01 (`Evaluation Window` | `Application Areas to Observe`) and three-column Table 02 (`Step` | `Action By` | `Action Required`) with `#0000FF` headers, `#FFFFFF` bold header text, and `1px solid #000000` cell borders.
- **Mobile (`320px`–`639px`):** Reduce outer horizontal padding, wrap subject and links cleanly (`break-words`), and render Table 01 & Table 02 as clean black-bordered vertical stacked cards preserving the exact `#0000FF` blue header bars, white bold headings, bullets, and numbered lists — **zero horizontal overflow**, **zero nested scrollbars**, **zero pinch-to-zoom**.
- **Excluded Gmail Chrome:** No Gemini summary box, no Remind Me button, no Inbox tags, no Star/Reply/Forward controls.

### Section 02 — Jotform Self-Assessment (`JotformPreview`)
- **Visual Fidelity:** Preserves official MRANTI Jotform header styling, exact bilingual field labels (with `Tarikh Pembelajaran` spelling retained), crisp muted read-only surfaces clearly distinguished from live editable inputs, and neutral read-only `Yes | No` segmented bars.
- **Desktop (`>= 640px`):** Clean 2-column grid for compact Employee & Training fields; full-width stacked blocks for Learning Objectives and Q1–Q3.
- **Mobile (`320px`–`639px`):** Single-column layout, compact non-bloated placeholder field heights, `0px` horizontal overflow, zero clipped text.
- **Tab Accessibility:** Full WAI-ARIA `role="tablist"` / `role="tab"` / `role="tabpanel"` with `aria-selected`, `aria-controls`, `aria-labelledby`, ArrowLeft/ArrowRight keyboard switching, and `>= 44px` touch targets.

---

## 5. Verification & Deliverables Plan

Before requesting owner approval for deployment:
1. Capture **before** screenshots of current 4-step `SC05` (desktop & mobile) for comparison.
2. Run `npm run typecheck`, `npm run lint`, `npm test` (updated unit tests covering 2-tab switching, unlocked `SC05 → SC06` navigation, stale `sessionStorage` migration, and strict privacy checks), `npm run build`, and `npm run test:e2e`.
3. Execute automated Playwright responsive + `axe-core` WCAG 2.2 AA verification across all **11 required viewports** (`320×568`, `360×640`, `375×667`, `390×844`, `412×915`, `430×932`, `768×1024`, `1024×768`, `1366×768`, `1440×900`, `1920×1080`) in both `ENG` and `BM`, verifying `0px` overflow, `0` console errors, `0` `mranti.jotform.com` occurrences, free tab switching, and unlocked `Continue`.
4. Capture **after** desktop, mobile, and full-page email screenshots.
5. Update MasterPlan documentation (`storyboard.md`, `content.md`, `workflow.md`, `current-context.md`, `decision-log.md`) and present all 13 required deliverables for review prior to any production deployment.
