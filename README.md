# MRANTI KL3 — Beyond the Training Room

Interactive, self-paced web guide (**2–3 minutes**) that helps MRANTI employees and supervisors understand **Kirkpatrick Level 3 (KL3)** — turning post-training knowledge into observable workplace action, reflection, and validation.

> **Simulation Notice:** This application runs 100% locally in the browser with fictional sample data (`DEMO001`). Completing this guide does **not** submit an official KL3 assessment. Staff must use the official Jotform link in their Talent Development email.

---

## Highlights

- **Six Active Click-Driven Scenes (`SC01`, `SC02`, `SC04`–`SC07`; `SC03` retained dormant via `INCLUDE_WHY_KL3_SCENE = false`):**
  1. **Start (`SC01`)** — Architectural twin-door opening gate leading from training into everyday workplace impact.
  2. **Journey (`SC02`)** — Interactive 4-stage flow (`Train → Apply → Reflect → Validate`) defining Kirkpatrick Level 3 (KL3) and explaining immediate post-training application across the 3-month window (up to 6 months for complex programmes) before the KL3 email arrives.
  3. **In Action (`SC04`)** — Direct BOMBA-anchored workplace application examples across 4 areas (*Knowledge Sharing*, *Work Improvement*, *Problem Solving*, *Collaboration and Innovation*) in a compact single-open mobile accordion and balanced 2-column desktop layout, with no quiz gating.
  4. **Employee Self-Assessment (`SC05`)** — *Self-Assessment by Employee*: 4-step local simulation (`Email → Employee & Training Details → Assessment Questions → Submission to Supervisor`) for training programmes registered by Talent Development, with learning objectives refresher, positive application messaging, inline Learn/Apply/Impact question tips, Internal/External branching, grayed-out non-editable preview fields, and equal, non-judgmental Yes/No treatment.
  5. **Supervisor Evaluation (`SC06`)** — *Supervisor Evaluation* (`Penilaian oleh Penyelia`): Simulated task notification (`"A task is assigned to you."`, `"Manager's Evaluation is assigned to you."`, 3-day window), live carry-over of `SC05` responses via `View Task`, and conceptual supervisor evaluation responsibilities.
  6. **Wrap Up (`SC07`)** — Closing takeaways, next-step reminder, and Replay.
- **Instant Bilingual Toggle (`ENG | BM`):** Switch seamlessly between casual corporate English (`KL3 Quick Guide`) and natural Malaysian corporate Bahasa Melayu (`KL3 Panduan Ringkas`) with synchronized `<html lang>`.
- **Connected Journey Metro Rail & Reload Persistence:** Display-only dynamic 6-node progress rail with **MRANTI Express** train in the sticky header, clickable MRANTI logo returning to `SC01`, and `sessionStorage` persistence so refreshing the browser keeps your current scene, sub-step, language, and sample answers (safely remapping any stale saved `'SC03'` session to `'SC02'`).
- **Accessible & Motion-Aware:** Built for WCAG 2.2 AA (`axe-core` verified, keyboard navigation, `>=44px` touch targets, `prefers-reduced-motion` support) with zero-license Web Audio API sound effects (off by default) and an optional local audio slot in `src/assets/audio/`.
- **Privacy by Design:** Zero backend, zero outbound network requests, zero live form submissions, and raw internal references excluded via `.gitignore`.

---

## Tech Stack

- **Core:** React 19, TypeScript (strict), Vite 8, Tailwind CSS 4
- **Motion & Icons:** GSAP 3 (`@gsap/react`), HTML5 Canvas 2D particles, Lucide React
- **Typography:** Self-hosted Plus Jakarta Sans & Inter (`@fontsource`)
- **Theme:** Option B *Learning in Motion* light palette (`#F8FCFF`, `#092354`, `#007D87`, `#38D5E5`, `#B5B8F5`)
- **Testing & QA:** Vitest, React Testing Library, Playwright (Chromium), `@axe-core/playwright`, ESLint (`eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`)

---

## Getting Started

**Prerequisites:** Node.js `20+` and npm.

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:5173/)
npm run dev
```

### Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Vite dev server with hot reload |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint + React Hooks + JSX a11y checks |
| `npm test` | Run Vitest unit & component tests |
| `npm run build` | Type-check and build production bundle into `dist/` |
| `npm run preview` | Preview built `dist/` bundle locally on `127.0.0.1:4173` |
| `npm run test:e2e` | Run Playwright E2E, responsive, perf, and `axe-core` AA tests |

> If Playwright Chromium is not installed yet on a fresh machine, run `npx playwright install chromium` once before `npm run test:e2e`.

---

## Project Structure

```text
├── public/                 # Transparent rounded-corner KL3 favicons (.ico, .png)
├── src/
│   ├── assets/             # Allowlisted MRANTI brand marks & optional audio slot
│   ├── audio/              # Off-by-default Web Audio API synthesized SFX engine
│   ├── components/         # SceneShell, ProgressBar (Metro Rail), NavigationBar, etc.
│   ├── content/            # Typed ENG/BM dictionary (i18n.ts), scenes metadata, fictional fixture
│   ├── scenes/             # SC01Portal through SC07Close
│   ├── state/              # ExperienceContext, reducer, types, sessionStorage persistence
│   └── styles/             # Tailwind CSS v4 entry & design tokens
├── tests/
│   ├── unit/               # Vitest + React Testing Library specs
│   └── e2e/                # Playwright acceptance, localization, privacy & a11y QA suites
├── docs/                   # Organized documentation by subject (see docs/README.md)
│   ├── project/            # Governance, planning, current-context, decision-log, handover
│   ├── design/             # Design system, UI/UX, storyboard, content, workflow, audio, assets
│   ├── engineering/        # Architecture, tech stack, testing, deployment
│   ├── assessment-refinement/ # Employee & supervisor assessment refinement specs
│   ├── stakeholder-content-refinement/ # Stakeholder copy, Kirkpatrick Model & BM refinement specs
│   ├── quality-audit/      # QA, accessibility, performance, and release-readiness audits & screenshots
│   └── superpowers/        # Feature design specs and implementation plans
└── AGENTS.md               # Canonical engineering & governance instructions
```

---

## Adding Optional Background Music

Background music is disabled by default until an approved track is supplied. See `src/assets/audio/README.md` for drop-in instructions.

---

## Governance & Reference Materials

- Browse [`docs/README.md`](docs/README.md) for the full documentation index.
- Read [`AGENTS.md`](AGENTS.md), [`docs/project/current-context.md`](docs/project/current-context.md), and [`docs/project/decision-log.md`](docs/project/decision-log.md) for full project governance, approved scope, and milestone history.
- Raw internal screenshots and legacy planning references remain local-only under `/references/` and `/assets/` (excluded by `.gitignore`) and must never be published.
