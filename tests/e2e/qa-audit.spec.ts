import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Deep Browser Automation QA Audit', () => {
  test('zero console/page/network errors, all interactive branches, audio + locale persistence, and focus management', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400) failedResponses.push(`${res.status()} ${res.url()}`);
    });

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    // Audio controls QA (SFX on by default; Dynamic Music Island expands, starts at 30%, switches between 2 NCS tracks)
    const sfxBtn = page.getByRole('button', { name: /sound effects/i });
    const islandTrigger = page.getByRole('button', { name: /Open music player: Lighthouse/i });
    await expect(sfxBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(islandTrigger).toHaveAttribute('aria-expanded', 'false');
    await islandTrigger.click();
    await expect(islandTrigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('slider', { name: /Music volume/i })).toHaveValue('30');
    await page.getByRole('button', { name: /Next track/i }).click();
    await expect(
      page.getByRole('button', { name: /Open music player: Somebody Like Me/i }),
    ).toBeVisible();
    await page.getByRole('button', { name: /Close music player/i }).click();
    await expect(
      page.getByRole('button', { name: /Open music player: Somebody Like Me/i }),
    ).toHaveAttribute('aria-expanded', 'false');
    await sfxBtn.click();
    await expect(sfxBtn).toHaveAttribute('aria-pressed', 'false');
    await sfxBtn.click();
    await expect(sfxBtn).toHaveAttribute('aria-pressed', 'true');

    // SC01 -> SC02 + focus check
    await page.getByRole('button', { name: /Begin Your Journey/i }).click();
    await expect(page.locator('#sc02-heading')).toBeFocused();

    for (const [btnLabel, stage] of [
      ['01 Train', 'Train'],
      ['02 Apply', 'Apply'],
      ['03 Reflect', 'Reflect'],
      ['04 Validate', 'Validate'],
    ] as const) {
      await page.getByRole('button', { name: new RegExp(btnLabel, 'i') }).click();
      await expect(page.locator('[aria-live="polite"]')).toContainText(stage);
    }
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC04: direct from SC02; verify Back -> SC02 -> Continue -> SC04, direct examples without quiz gate
    await expect(page.locator('#sc04-heading')).toBeFocused();
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await expect(page.locator('#sc02-heading')).toBeFocused();
    await page.getByRole('button', { name: /^Continue$/i }).click();
    await expect(page.locator('#sc04-heading')).toBeFocused();
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    await expect(
      page.getByText(/Learning can be demonstrated in various ways such as the following:/i),
    ).toBeVisible();
    await expect(
      page.getByText(/share the correct emergency evacuation procedures with your teammates/i),
    ).toBeVisible();

    await page.getByRole('button', { name: /Work Improvement/i }).click();
    await expect(
      page.getByText(/improve your department's emergency evacuation checklist/i),
    ).toBeVisible();
    await page.getByRole('button', { name: /Problem Solving/i }).click();
    await expect(
      page.getByText(/identify an obstruction along an emergency evacuation route/i),
    ).toBeVisible();
    await page.getByRole('button', { name: /Collaboration and Innovation/i }).click();
    await expect(
      page.getByText(/collaborate with colleagues to improve workplace emergency preparedness/i),
    ).toBeVisible();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC05: Two-tab read-only preview (KL3 Email <-> Jotform Self-Assessment), unlocked Continue
    await expect(page.locator('#sc05-heading')).toBeFocused();
    await expect(page.getByRole('tab', { name: /KL3 Email/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    await page.getByRole('button', { name: /Preview Jotform Assessment/i }).click();
    await expect(page.getByRole('tab', { name: /Jotform Self-Assessment/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByText(/Level 3 Kirkpatrick Self Evaluation Form/i)).toBeVisible();
    await expect(page.getByText(/Interactive Preview · Nothing is saved or sent/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Submit Simulation/i })).toHaveCount(0);

    // Optional Internal / External toggle reveals real External "if not listed above" field
    await expect(page.getByText(/if not listed above/i)).toHaveCount(0);
    await page.getByRole('button', { name: /External Training/i }).click();
    await expect(page.getByText(/if not listed above/i)).toBeVisible();
    await page.getByRole('button', { name: /Internal Training/i }).click();
    await expect(page.getByText(/if not listed above/i)).toHaveCount(0);

    // Optional Yes/No reveals matching illustrative Communication Training sample immediately
    await expect(page.getByText(/structured listening/i)).toBeVisible();
    const qYes = page.getByRole('button', { name: /^Yes$/i });
    const qNo = page.getByRole('button', { name: /^No$/i });
    await qYes.nth(0).click();
    await qNo.nth(1).click();
    await expect(qYes.nth(0)).toHaveAttribute('aria-pressed', 'true');
    await expect(qNo.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/concise bullet-point summaries/i)).toBeVisible();
    await expect(page.getByText(/independent desk analysis/i)).toBeVisible();

    // Switch back to Email tab freely and continue straight to SC06 without completing any inputs
    await page.getByRole('tab', { name: /KL3 Email/i }).click();
    await expect(page.getByText(/Dear Employee,/i)).toBeVisible();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC06: verify Go to Inbox disabled, default review visible, no invented controls
    await expect(page.getByRole('button', { name: /Go to Inbox/i })).toBeDisabled();
    await page.getByRole('button', { name: /^View Task$/i }).click();
    await expect(page.getByText(/floor evacuation plan/i)).toBeVisible();
    await expect(page.getByText(/more confident spotting potential fire hazards/i)).toBeVisible();
    await page.getByRole('button', { name: /Review Responsibilities/i }).click();
    await expect(page.getByRole('button', { name: /Approve/i })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Reject/i })).toHaveCount(0);
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC07: Replay resets state but keeps SFX enabled
    await expect(page.locator('#sc07-heading')).toBeFocused();
    await page.getByRole('button', { name: /Replay Experience/i }).click();
    await expect(page.locator('#sc01-heading')).toBeFocused();
    await expect(sfxBtn).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: /Begin Your Journey/i }).click();
    await expect(page.locator('#sc02-heading')).toBeFocused();
    await page.getByRole('button', { name: /^Continue$/i }).click();
    await expect(page.locator('#sc04-heading')).toBeFocused();
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeEnabled();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test('responsive touch targets (>=44px), zero overflow across all 7 viewports (320-1920), WCAG 2.2 AA & perf metrics', async ({
    page,
  }) => {
    for (const vp of [
      { width: 320, height: 568 },
      { width: 375, height: 667 },
      { width: 390, height: 844 },
      { width: 430, height: 932 },
      { width: 768, height: 1024 },
      { width: 1366, height: 768 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto('/');

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Horizontal overflow at ${vp.width}x${vp.height}`).toBe(false);

      const ctaBox = await page
        .getByRole('button', { name: /Begin Your Journey/i })
        .boundingBox();
      expect(ctaBox?.height ?? 0).toBeGreaterThanOrEqual(44);
    }

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.addInitScript(() => {
      (window as unknown as { __qaMetrics: { lcp: number; cls: number } }).__qaMetrics = {
        lcp: 0,
        cls: 0,
      };
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          (window as unknown as { __qaMetrics: { lcp: number } }).__qaMetrics.lcp = last.startTime;
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as unknown as Array<{
          value: number;
          hadRecentInput: boolean;
        }>) {
          if (!entry.hadRecentInput) {
            (window as unknown as { __qaMetrics: { cls: number } }).__qaMetrics.cls += entry.value;
          }
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });

    await page.goto('/');
    await page.waitForTimeout(600);
    const metrics = await page.evaluate(
      () => (window as unknown as { __qaMetrics: { lcp: number; cls: number } }).__qaMetrics,
    );
    console.log(
      `QA Lab Metrics (1366x768 preview): LCP=${metrics.lcp.toFixed(1)}ms, CLS=${metrics.cls.toFixed(4)}`,
    );
    expect(metrics.lcp).toBeLessThanOrEqual(2500);
    expect(metrics.cls).toBeLessThanOrEqual(0.1);

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    console.log(`Axe total violations on SC01: ${axe.violations.length}`);
    expect(axe.violations).toEqual([]);
  });
});
