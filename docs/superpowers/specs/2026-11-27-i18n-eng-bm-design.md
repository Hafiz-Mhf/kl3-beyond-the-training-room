# MRANTI KL3 — Casual Corporate ENG & Natural Corporate BM Localization Spec

**Date:** 2026-11-27  
**Approved Mode:** Option A — Smart Real-World Localization (`ENG | BM`)

## Scope & Rules
- Header segmented toggle `ENG | BM` (`min-h-[44px]`, accessible `aria-pressed`, zero horizontal overflow at `320px`).
- `locale: 'en' | 'ms'` stored in `ExperienceContext` (`SET_LOCALE`), synced to `document.documentElement.lang`, preserved across `Back` and `Replay Experience`.
- **English voice:** Warm, clear, casual corporate English (no stiff academic phrasing).
- **Bahasa Melayu voice:** Natural, concise Malaysian casual-corporate BM (not literal direct translation).
- **Real-world anchoring:** Inside SC06/SC07 white cards, preserve real Jotform bilingual field labels (`Tarikh Pembelajaran` fixed) and official Jotform email subject (`"A task is assigned to you."` / `Jotform <noreply@mranti.my>`), while switching all surrounding guidance, actions, and sample reflections between ENG and BM.
- **Brand footer:** Official MRANTI tagline `WIN TOGETHER | BE THE CHANGE | ACCELERATE IMPACT` remains unchanged.

