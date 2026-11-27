# MRANTI KL3 — Motion Graphics, Kinetic Typography & Light Gamification Upgrade Spec

**Date:** 2026-11-27  
**Approved Direction:** Option A — Elevated Cinematic Corporate Futurism + Light Gamification  
**Engine:** GSAP (`@gsap/react`) + Lightweight HTML5 Canvas 2D Particles + Crafted SVG/CSS 3D (zero extra runtime dependencies)

## Core Upgrades
1. **Global Atmosphere (`AmbientBackdrop.tsx`, `KineticHeading.tsx`, `ParticleBurst.tsx`):**
   - Subtle perspective grid + drifting navy/cyan radial atmosphere + Canvas 2D floating micro-nodes (~28 soft particles, disabled under `prefers-reduced-motion`).
   - Word-by-word GSAP `clip-path` kinetic display headings (`Space Grotesk`).
   - Restrained cyan/blue/white Canvas 2D `ParticleBurst` on signature wins (SC03 bridge lock-in, SC04 transfer move, SC08 arrival).
   - Zero-license Web Audio API expanded with `warp`, `flip`, `spark`, and `fanfare` cues (off by default).
2. **Scene Motion & Gamification:**
   - **SC01:** Pointer-reactive 3D-tilted luminous SVG portal (`±8deg`, disabled on touch/reduced motion), pulsing concentric rings, upward light streaks, and 350ms portal warp transition into SC02.
   - **SC02:** Animated SVG energy beam sweeping across `Train -> Apply -> Reflect -> Validate`.
   - **SC03:** Bold `Knowing ≠ Doing.` kinetic headline; clicking `Connect Learning to Work` draws the suspension bridge, races a glowing cyan orb from Training to Workplace, illuminates the Workplace beacon, fires a subtle particle burst, and unlocks `Continue`.
   - **SC04:** Interactive 2-choice **"Make Your Move"** scenario inside each of the 4 application areas (passive habit vs active KL3 transfer). Passive option provides coaching feedback; transfer option confirms with a subtle particle spark, shows the practical example, and unlocks `Continue` (other 3 areas optional, zero scores).
   - **SC05:** Accessible 180deg CSS 3D flip cards (`Learn`, `Apply`, `Impact`, optional exploration counter) + interactive `Month 1 -> Month 2 -> Month 3` timeline progression bar (with 6-month complex training note).
   - **SC06 & SC07:** Slide-fade substep transitions, subtle incoming-task pulse on simulated emails, and animated Employee -> Supervisor transfer beam on SC06 handoff. White form clarity, bilingual labels, and equal `Yes`/`No` treatment preserved.
   - **SC08:** Animated luminous horizon arc + light rays behind `Make Learning Count.`, one-shot restrained cyan particle burst, 4-item Journey Takeaways summary, and clean `Replay Experience`.
3. **Quality Floor:** Strict TS, ESLint + `jsx-a11y`, Vitest, Playwright E2E across `320px`/`768px`/`1366px`, `@axe-core/playwright` WCAG 2.2 AA (`0` violations), `prefers-reduced-motion: reduce`, zero outbound requests, zero console errors.

