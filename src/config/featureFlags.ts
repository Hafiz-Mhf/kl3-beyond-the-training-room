/**
 * Central developer-controlled feature flags.
 *
 * Production default: `employeeJotformSimulation: false` (email-only active view in SC05).
 *
 * Restoration procedure:
 * 1. Change `employeeJotformSimulation` to `true` below.
 * 2. Run `npm run typecheck && npm run lint && npm test && npm run build`.
 * 3. Verify both desktop & mobile views before redeploying.
 *
 * Security note: Feature flags are not security controls. All retained simulation
 * components and sample data remain strictly privacy-safe with zero real employee
 * data, live Jotform links, or backend submission endpoints.
 */
export const FEATURE_FLAGS = {
  employeeJotformSimulation: false,
} as const;

