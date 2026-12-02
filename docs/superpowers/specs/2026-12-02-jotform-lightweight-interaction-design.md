# Lightweight Jotform Interaction Refinement (`SC05` Tab 2) — Design Specification

**Date:** 2026-12-02  
**Status:** Approved (2026-12-02)  
**Scope:** `src/components/sc05/JotformPreview.tsx` and its bilingual strings in `src/content/i18n.ts`. Preserves `KL3EmailPreview.tsx`, two-tab `SC05EmployeeSim.tsx`, `SC06SupervisorSim.tsx`, all other scenes, and global state unchanged.

## Intent & Guiding Principle
**Email — Read. Jotform — Explore. Supervisor Evaluation — Continue.**  
Restore lightweight, strictly optional interactivity inside Section 4 (*Self-Assessment Questions*) of the `Jotform Self-Assessment` preview without reintroducing mandatory inputs, validation, scoring, progress tracking, or simulated submission.

## Approved Design
- **Unchanged Read-Only Sections:** `KL3 Email` tab, `1. Employee Information`, `2. Training Information`, `3. Learning Objectives`, and the Supervisor Handoff card stay read-only and unchanged.
- **Top Indicator Strip:** `"Interactive Preview · Nothing is saved or sent"` (BM: `"Pratonton Interaktif · Tiada data disimpan atau dihantar"`).
- **Ephemeral Local State Only:** All Q1/Q2/Q3 exploration state lives solely in local component `useState` inside `JotformPreview.tsx` — zero `sessionStorage` persistence, zero global reducer coupling, zero data collection.
- **Question 1:** Starts with neutral read-only guidance prompt (never pre-filled) + optional `"Show sample response"` / `"Hide sample response"` button revealing a clearly badged Communication Training illustrative example in place.
- **Questions 2 & 3:** Independent clickable Jotform-style `Yes | No` segmented buttons (`min-h-[44px]`, `aria-pressed`, subtle Ocean Teal active fill, existing `'select'` SFX; clicking active option clears it). Selecting `Yes` or `No` keeps scroll position stationary and enables an optional per-question `"Show sample response"` / `"Hide sample response"` button inside the `Elaborate for the above.` block directly below, revealing a clearly badged, equally respectful Communication Training example for that choice.
- **Zero Gating:** `Continue` to `Supervisor Evaluation` remains always unlocked without touching any question.

