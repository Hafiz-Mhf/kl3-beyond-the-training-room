# Asset register
| Path | Role | Status |
|---|---|---|
| assets/brand/mranti-logo.png | Original supplied logo | Preserve; verify owner approval |
| assets/brand/tagline.png | Corporate tagline | Preserve exact wording |
| assets/banner/ | Draft GIF and fallback | Historical reference; not a website deliverable |
| references/storyboards/master-original.png | Historical creative reference | Internal reference |
| references/storyboards/original-*.png, revised-*.png | Earlier concepts | Supplementary |
| references/legacy/team-level-up.html | Team functional prototype | Read-only reference |
| references/legacy/KL3_Prototype.html | Older prototype | Historical |
| references/legacy/v2-planning/ | Previous specs | Superseded |
| references/source/ | Actual workflow screenshots and posters | Internal only; may contain identifiers |
| src/assets/brand/mranti-logo.png | Approved runtime MRANTI 30 Years header logo (`10.3 kB`) | Active in V2 (`main`) |
| src/assets/supervisor/supervisor-email-notification.webp | Permanently anonymised actual Jotform supervisor email notification screenshot (`1181×875`, `40.1 KB`, metadata-stripped WebP, non-generative crop/mask: Gemini banner, `Inbox x`, timestamp, Gmail chrome removed; `[Employee ID]` & `[Employee Name]` masked) | Active in `SC06SupervisorSim.tsx` |
| src/assets/audio/lighthouse-ncs.mp3 | Owner-supplied NCS Track 1 (`JJD & Azertion - Lighthouse`, `128 kbps`, `2.77 MB`) | Active with NCS attribution (`ncs.io/lighthouse`) |
| src/assets/audio/somebody-like-me-ncs.mp3 | Owner-supplied NCS Track 2 (`JJD, Halvorsen, Division One - Somebody Like Me`, `128 kbps`, `2.66 MB`) | Active with NCS attribution (`ncs.io/jjdsomebody`) |
| public/og-kl3-guide.png | Branded `1200×630` Open Graph / Teams / WhatsApp preview card | Active in V2 (`index.html`) |
| public/favicon-*.png, favicon.ico, apple-touch-icon.png | KL3 browser & home-screen icons | Active in V2 (`index.html`) |
| KL3_Assessment_Refinement/reference_private/supervisor_email_original.webp | Unredacted raw supervisor email source screenshot (`1977×1067`) | Private local reference only; permanently excluded via `.gitignore` (never committed or deployed) |

Tagline: WIN TOGETHER | BE THE CHANGE | ACCELERATE IMPACT. No generated logo replacements. Do not publish raw reference files. New supervisor screenshots included unmodified for internal inspection; redact before sharing externally.

V3.3 / V2 governance: runtime derivatives are imported from `src/assets/` or served cleanly from `public/` only; raw references remain private outside `src/` and `public/`. Font dependencies (`@fontsource/plus-jakarta-sans` & `@fontsource/inter`, OFL-1.1) are subset to Latin weights only.
