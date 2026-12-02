# MRANTI KL3 — Assessment Experience Refinement (`SC05` Email-Only Flag + `SC06` Actual Notification Screenshot)

**Date:** 2026-12-02  
**Status:** Approved (2026-12-02)  
**Supersedes:** Previous `SC05` & `SC06` simulation refinement specs (`KL3_Assessment_Refinement/` pack).

---

## 1. Decisions & Architecture

1. **Git Archive Checkpoint & Privacy Protection:**
   - Tag `03cd7c6` locally as `archive/pre-email-only-refinement` to preserve the previous 3-step `SC06SupervisorSim.tsx` implementation permanently in Git history.
   - Ignore `/KL3_Assessment_Refinement/` in `.gitignore` so `reference_private/supervisor_email_original.webp` is never committed or deployed.
2. **Central Developer Feature Flag (`src/config/featureFlags.ts`):**
   - `export const FEATURE_FLAGS = { employeeJotformSimulation: false } as const;` (default `false` in production; zero public UI toggle or hidden user navigation).
   - **Flag `false` (Production Default):** `SC05EmployeeSim.tsx` conditionally renders **only** the complete authentic English `KL3EmailPreview` (without internal tabs or `"Preview Jotform Assessment"` button) plus the compact localized transition callout below the email. `JotformPreview` is lazy-loaded only when `true` so it is never mounted, focusable, or initialized when `false`.
   - **Flag `true` (Developer Restoration):** Restores the latest two-tab `KL3 Email | Jotform Self-Assessment` experience (`03cd7c6`: `Internal | External` toggle, direct Q1 sample, optional `Yes | No` illustrative responses on Q2/Q3) with zero mandatory completion and zero simulated data transfer to `SC06`.
   - Preserve all employee simulation files (`JotformPreview.tsx`, `i18n.ts` simulation strings, `COMMUNICATION_SAMPLE`, unit tests) intact — do **not** delete them.
3. **Scene 4 (`SC05` — Employee Self-Assessment, flag `false`):**
   - Heading: `Employee Self-Assessment` / `Penilaian Kendiri Staf`.
   - Intro (EN): `"Three months after completing a training programme registered by Talent Development, you will receive a KL3 self-assessment email from Talent Development. Below is a sample of the email you will receive."`
   - Intro (BM): `"Tiga bulan selepas menamatkan program latihan yang didaftarkan oleh Talent Development, anda akan menerima e-mel penilaian kendiri KL3 daripada Talent Development. Berikut merupakan contoh e-mel yang akan anda terima."`
   - Complete anonymized KL3 invitation email (`Sample Email · For Reference Only` / `Contoh E-mel · Untuk Rujukan Sahaja`, generic `TD` / `Talent Development`, `Communication Training` consistency adaptation noted pending TD confirmation, safe non-functional Jotform reference, original blue tables & Manager Assessment wording preserved).
   - Transition callout outside email (EN): `"Complete your self-assessment through the Jotform link provided in your actual KL3 email. Once submitted, your immediate supervisor will receive an email notification to complete the evaluation."`
   - Transition callout outside email (BM): `"Lengkapkan penilaian kendiri anda melalui pautan Jotform yang disediakan dalam e-mel KL3 sebenar. Selepas dihantar, penyelia terdekat anda akan menerima e-mel pemberitahuan untuk melengkapkan penilaian."`
   - `Back` → `SC04` (`Learning in Action`); `Continue` → `SC06` (`Supervisor Evaluation`).
4. **Scene 5 (`SC06` — Supervisor Evaluation, Single Page Only):**
   - Replace the 3-step simulation with a single static page; remove internal tabs, interactive `View Task`, review/role simulations, and simulated employee-to-supervisor data transfer; simplify `experienceReducer.ts` so `NEXT` advances `SC06 → SC07` and `BACK` returns `SC06 → SC05` directly (with safe `sessionStorage` recovery).
   - Heading: `Supervisor Evaluation` / `Penilaian oleh Penyelia`.
   - Intro (EN): `"Once the employee submits their self-assessment, the immediate supervisor will receive an email notification from Jotform to complete the evaluation."`
   - Intro (BM): `"Selepas pekerja menghantar penilaian kendiri, penyelia terdekat akan menerima e-mel pemberitahuan daripada Jotform untuk melengkapkan penilaian."`
   - Reference label: `Sample Email Notification · For Reference Only` / `Contoh E-mel Pemberitahuan · Untuk Rujukan Sahaja`.
   - **Permanently Anonymised Actual Screenshot (`src/assets/supervisor/supervisor-email-notification.webp`):**
     - Non-generative crop/splice + opaque pixel redaction from `KL3_Assessment_Refinement/reference_private/supervisor_email_original.webp` (zero AI generation; metadata stripped).
     - Removes Gemini summary panel, `Inbox x` chip, relative timestamp (`Tue, Nov 24...`), and Gmail toolbar icons.
     - Preserves `"A task is assigned to you."`, `Jotform <noreply@mranti.my>`, Jotform logo, `"Manager's Evaluation is assigned to you. Please complete this task within 3 days from receipt date."`, static `View Task` / `Go to Inbox` buttons, and `Level 3 Kirkpatrick Self Evaluation Form` header with `Employee ID` permanently masked to **`[Employee ID]`** and `Full Name` permanently masked to **`[Employee Name]`** (per owner direction for clarity).
     - Static image only + optional accessible **"View full size"** / **"Lihat saiz penuh"** modal (`role="dialog"`, `Esc`-dismissible) for comfortable mobile zoom + essential notification text reproduced accessibly outside the image.
   - **3-Day Reminder Box:**
     - Title: `Within 3 days` / `Dalam tempoh 3 hari`.
     - EN: `"The immediate supervisor should review the employee's self-assessment and complete the evaluation within three days of receiving the notification."`
     - BM: `"Penyelia terdekat perlu menyemak penilaian kendiri pekerja dan melengkapkan penilaian dalam tempoh tiga hari selepas menerima e-mel pemberitahuan."`
   - `Back` → `SC05` (`Employee Self-Assessment`); `Continue` → `SC07` (`Wrap Up`).
5. **Testing & Governance:**
   - Test both `employeeJotformSimulation: false` (all 11 viewports `320×568`–`1920×1080` in ENG & BM + `axe-core` WCAG 2.0/2.1/2.2 AA) and `true` (restoration proof on desktop & mobile), then reset to `false` and verify production `dist/` omits `JotformPreview` and private data.
   - Present full 8-item review package locally before any push or Vercel deployment.
