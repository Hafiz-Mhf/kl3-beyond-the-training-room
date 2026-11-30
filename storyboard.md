# Active six-scene storyboard
Visual reference: references/storyboards/balanced-eight-scene.png (historical direction; standalone assessment overview removed per stakeholder review; Page 3 "Why KL3 Matters" / `SC03` excluded per team direction via `INCLUDE_WHY_KL3_SCENE = false` in `src/content/scenes.ts` and retained dormant in source). Text governs interactions; source screenshots govern workflow. Main scenes advance only by click; local scrolling allowed.
| Step | Scene | Main message | Action and feedback | Target seconds |
|---:|---|---|---|---:|
| 1 | SC01 Discover | Beyond the Training Room — Learning doesn't end when training does. | Begin; twin-door gate opens and transitions | 5 |
| 2 | SC02 Discover | The Learning Journey — Kirkpatrick Level 3 (KL3) checks workplace application; Train → Apply (immediately across 3-month window) → Reflect (KL3 email after 3 months) → Validate | Reveal journey stages, optional stage details, Continue directly to SC04 | 15 |
| — | SC03 (Dormant) | Why KL3 Matters — Knowing ≠ Doing. Excluded from active flow (`INCLUDE_WHY_KL3_SCENE = false`); kept in `src/scenes/SC03Bridge.tsx` for one-flag restoration. | Inactive | — |
| 3 | SC04 Explore | Learning in Action — Learning can be demonstrated in various ways such as the following: | Select any of four areas (compact inline accordion on mobile, 2-column split on desktop) to view direct workplace application examples; Continue always unlocked | 15 |
| 4 | SC05 Experience | Self-Assessment by Employee — Email arrives 3 months after completing training registered by Talent Development. | Simulated email (with timing & learning objectives) → Employee & Training Details (Internal/External branch) → Assessment Questions with positive messaging & inline Learn/Apply/Impact tips → Submission to Supervisor | 50 |
| 5 | SC06 Experience | Supervisor Evaluation — Understand supervisor review and confirmation. | Open simulated notification ("A task is assigned to you." / "Manager's Evaluation is assigned to you.") → Review Submission → conceptual Supervisor Role | 25 |
| 6 | SC07 Close | Make Learning Count. | Complete guide; return to official email or replay | 5 |
Total 120 seconds estimated, not enforced. No forced waits. Back available after opening; retain state. No required quiz or every-card click. Closing does not indicate official assessment completion.
