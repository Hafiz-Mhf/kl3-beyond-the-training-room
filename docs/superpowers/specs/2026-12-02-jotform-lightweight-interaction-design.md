# Lightweight Jotform Interaction Refinement (`SC05` Tab 2) — Design Specification

**Date:** 2026-12-02  
**Status:** Approved & Adjusted (2026-12-02)  
**Scope:** `src/components/sc05/JotformPreview.tsx` and its bilingual strings in `src/content/i18n.ts`. Preserves `KL3EmailPreview.tsx`, two-tab `SC05EmployeeSim.tsx`, `SC06SupervisorSim.tsx`, all other scenes, and global state unchanged.

## Intent & Guiding Principle
**Email — Read. Jotform — Explore. Supervisor Evaluation — Continue.**  
Provide lightweight, strictly optional interactivity inside the `Jotform Self-Assessment` preview without reintroducing mandatory inputs, validation, scoring, progress tracking, or simulated submission.

## Approved Design
- **Unchanged Read-Only Sections:** `KL3 Email` tab, `1. Employee Information`, `3. Learning Objectives`, and the Supervisor Handoff card stay read-only and unchanged.
- **Top Indicator Strip:** `"Interactive Preview · Nothing is saved or sent"` (BM: `"Pratonton Interaktif · Tiada data disimpan atau dihantar"`).
- **Ephemeral Local State Only:** All preview interaction state lives solely in local component `useState` inside `JotformPreview.tsx` — zero `sessionStorage` persistence, zero global reducer coupling, zero data collection.
- **Section 2 — Optional `Internal Training | External Training` Toggle:** Defaults to `Internal Training`; switching to `External Training` updates labels to `Date of external training...` / `External Learning Programme...` and reveals the real Jotform optional field `if not listed above` directly in place.
- **Question 1:** Displays the clearly badged `Illustrative example · Communication Training` sample response directly in the read-only box (no extra Show/Hide click needed).
- **Questions 2 & 3:** Independent clickable Jotform-style `Yes | No` segmented buttons (`min-h-[44px]`, `aria-pressed`, subtle Ocean Teal active fill, existing `'select'` SFX; clicking active option clears it). Tapping `Yes` or `No` immediately displays the matching clearly badged, equally respectful Communication Training illustrative response directly inside `Elaborate for the above.` with zero scroll jumps.
- **Zero Gating:** `Continue` to `Supervisor Evaluation` remains always unlocked without touching any control.
