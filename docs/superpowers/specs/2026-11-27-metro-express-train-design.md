# MRANTI Express Metro Rail Train Animation — Design Spec

**Date:** 2026-11-27  
**Target:** `src/components/ProgressBar.tsx`, `src/components/MetroTrain.tsx`, `src/styles/tokens.css`  
**Theme:** Option B — *Learning in Motion* (`#092354`, `#007D87`, `#38D5E5`, `#B5B8F5`)

## Summary
Add a miniature aerodynamic **MRANTI Express** bullet train riding on a slim overhead maglev lane aligned directly above the 7-station Connected Journey Metro Rail (`Start → Wrap Up`).

## Architecture & Geometry
- **Overhead Lane:** Rendered inside `ProgressBar.tsx` directly above the 7-node station rail, using identical horizontal inset (`left-[7.14%] right-[7.14%]`) so `left: (currentIndex / 6) * 100%` centers the train precisely over every station `1`–`7` across all viewports (`320px`–`1920px`).
- **Vector Artwork (`MetroTrain.tsx`):** Custom inline SVG (`46×16` desktop / `32×11` mobile): Deep Navy `#092354` fuselage, Ocean Teal `#007D87` nose accent and racing stripe, 3 Fresh Aqua `#38D5E5` cabin windows, tapered aqua headlight beam, maglev undercarriage shadow, and 2-line speed streak behind the tail.
- **Motion Choreography (Frame-Locked GSAP + Directional Scene Slide):**
  - First render & reload: positioned once via static `initialPctRef` (`CLS = 0`, zero unwanted entrance glide; React never overwrites `left`/`width` before GSAP runs).
  - Forward transition (`NEXT`): faces right (`scaleX: 1`), subtle acceleration crouch (`rotate: -3deg`), drives smoothly (`0.86s`–`1.05s`, `power2.inOut`) from previous station to new station frame-locked with the Ocean Teal rail bar (`railFillRef`), flares 3 tail speed streaks & extended aqua headlight cone, pitches into braking (`rotate: +2.2deg → 0`), and fires an aqua arrival ripple ring over the destination station node.
  - Reverse transition (`BACK` / `GO_HOME` / `REPLAY`): flips (`scaleX: -1`) while driving back with frame-locked rail retraction, then turns forward on arrival.
  - Synchronized scene transition (`SceneShell.tsx`): incoming station glides gently `±34px → 0` (`0.46s`, `power3.out`, `opacity: 0.88 → 1`, `clearProps`) matching the train's travel direction.
- **Accessibility & Constraints:**
  - Strictly `aria-hidden="true"` decorative layer (`<nav>` / `aria-current="step"` unchanged).
  - `prefers-reduced-motion: reduce`: snaps immediately to target station with zero glide, idle hover, or speed trails.
  - Zero added dependencies, zero horizontal overflow across `320px`–`1920px`, zero `detect.mjs` / `axe-core` findings.

