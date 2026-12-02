# Workflow source map
Employee: receive official Talent Development email → review training, deadline and instructions → open official Jotform (login/signup per email) → employee and supervisor details → internal/external training branch → three questions → submit → assigned supervisor task.
Supervisor: receive email “A task is assigned to you.” from Jotform (noreply@mranti.my) → read instruction “Manager's Evaluation is assigned to you. Please complete this task within 3 days from receipt date.” → View Task / Go to Inbox → review submitted details → manager evaluation. Actual manager screen and final action not supplied.

| Source | Active scene | Evidence status |
|---|---|---|
| email-01/02.png | SC05 | Historical email recreated in `KL3EmailPreview.tsx`; active default shows email-only view + compact transition guidance; private Jotform URL omitted |
| employee-details.png, internal-training.png, external-training.png, self-assessment.png | SC05 (Dormant) | Preserved in `JotformPreview.tsx` behind `FEATURE_FLAGS.employeeJotformSimulation = false` in `src/config/featureFlags.ts` (one-flag restoration) |
| `supervisor_email_original.webp` (private raw, gitignored) → `src/assets/supervisor/supervisor-email-notification.webp` | SC06 | Permanently anonymised non-generative WebP screenshot (`1181×875`, `40.1 KB`, Gemini/Gmail UI removed, `[Employee ID]` & `[Employee Name]` masked) displayed on single clean page with accessible text summary & 3-day reminder |
| Missing employee confirmation | SC05 | Replaced by concise transition callout below email (`emailOnlyTransition`) |
| Missing View Task destination, manager questions and final confirmation | SC06 | Prior 3-step simulation removed from active experience and archived at Git tag `archive/pre-email-only-refinement`; single-page screenshot only, zero invented controls |
All raw source files remain under gitignored `references/source/` or `KL3_Assessment_Refinement/reference_private/` and are never committed or published.

Use fixed fictional identity (DEMO001, Sample Employee, employee@example.com, Sample Supervisor, supervisor@example.com). Raw screenshots contain identifiers and potentially live links: internal only; redact before any release. Use same demo responses across POV. Never send a real email. Screenshot of Gmail AI-generated due date is not policy; use notification body instruction. Confirm current SLA and policy with Talent Development.
