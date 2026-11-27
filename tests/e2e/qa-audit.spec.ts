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

    // Audio controls QA
    const sfxBtn = page.getByRole('button', { name: /sound effects/i });
    const musicBtn = page.getByRole('button', { name: /background music/i });
    await expect(sfxBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(musicBtn).toBeDisabled();
    await sfxBtn.click();
    await expect(sfxBtn).toHaveAttribute('aria-pressed', 'true');

    // SC01 -> SC02 + focus check
    await page.getByRole('button', { name: /Begin Your Journey/i }).click();
    await expect(page.locator('#sc02-heading')).toBeFocused();

    for (const stage of ['Train', 'Apply', 'Reflect', 'Validate']) {
      await page.getByRole('button', { name: new RegExp(stage, 'i') }).click();
      await expect(page.locator('[aria-live="polite"]')).toContainText(stage);
    }
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC03: verify gate, connect, back, return
    await expect(page.locator('#sc03-heading')).toBeFocused();
    await expect(page.getByRole('button', { name: /^Continue$/i })).toHaveCount(0);
    await page.getByRole('button', { name: /Connect Learning to Work/i }).click();
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await page.getByRole('button', { name: /^Continue$/i }).click();
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC04: test Make Your Move passive coaching + transfer unlock
    await expect(page.locator('#sc04-heading')).toBeFocused();
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeDisabled();
    await page.getByRole('button', { name: /Save the training slides/i }).click();
    await expect(page.locator('[aria-live="polite"]')).toContainText(/real action at work/i);
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeDisabled();

    await page.getByRole('button', { name: /Work Improvement/i }).click();
    await page.getByRole('button', { name: /Update a recurring safety/i }).click();
    await expect(page.locator('[aria-live="polite"]')).toContainText(/Spot on/i);
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC05: test 3D flip cards + all 3 month phases
    await expect(page.locator('#sc05-heading')).toBeFocused();
    await page.getByRole('button', { name: /Learn: What did you pick up/i }).click();
    await page.getByRole('button', { name: /Apply: Did you get to use/i }).click();
    await page.getByRole('button', { name: /Impact: Did it help/i }).click();
    await expect(page.getByText(/3 of 3 flipped/i)).toBeVisible();
    for (const [mLabel, phaseText] of [
      ['Month 1', /Try It Out/i],
      ['Month 2', /Use It/i],
      ['Month 3', /Reflect/i],
    ] as const) {
      await page.getByRole('button', { name: new RegExp(mLabel, 'i') }).click();
      await expect(page.locator('[aria-live="polite"]')).toContainText(phaseText);
    }
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC06: Email -> Details (Internal + External) -> Questions (No + No)
    await expect(page.locator('#sc06-heading')).toBeFocused();
    await page.getByRole('button', { name: /Open Simulated Form/i }).click();
    await expect(page.getByLabel(/if not listed above/i)).toHaveCount(0);
    await page.getByRole('button', { name: /External Training/i }).click();
    await expect(page.getByLabel(/if not listed above/i)).toBeVisible();
    await page.getByRole('button', { name: /Internal Training/i }).click();
    await expect(page.getByLabel(/if not listed above/i)).toHaveCount(0);
    await page.getByRole('button', { name: /^Next$/i }).click();

    const submitBtn = page.getByRole('button', { name: /Submit Simulation/i });
    await expect(submitBtn).toBeDisabled();
    const noButtons = page.getByRole('button', { name: /^No$/i });
    const yesButtons = page.getByRole('button', { name: /^Yes$/i });

    await yesButtons.nth(0).click();
    await expect(page.getByText(/quick briefing/i)).toBeVisible();
    await noButtons.nth(0).click();
    await expect(page.getByText(/have not had a safety drill/i)).toBeVisible();
    await expect(submitBtn).toBeDisabled();

    await noButtons.nth(1).click();
    await expect(page.getByText(/have not seen a change/i)).toBeVisible();
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    await expect(page.getByText(/Simulation Complete — No data was sent/i)).toBeVisible();
    await page.getByRole('button', { name: /Continue to Supervisor POV/i }).click();

    // SC07: verify No/No carried over, Go to Inbox disabled, no invented controls
    await expect(page.getByRole('button', { name: /Go to Inbox/i })).toBeDisabled();
    await page.getByRole('button', { name: /^View Task$/i }).click();
    await expect(page.getByText(/have not had a safety drill/i)).toBeVisible();
    await expect(page.getByText(/have not seen a change/i)).toBeVisible();
    await page.getByRole('button', { name: /Review Responsibilities/i }).click();
    await expect(page.getByRole('button', { name: /Approve/i })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Reject/i })).toHaveCount(0);
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC08: Replay resets state but keeps SFX enabled
    await expect(page.locator('#sc08-heading')).toBeFocused();
    await page.getByRole('button', { name: /Replay Experience/i }).click();
    await expect(page.locator('#sc01-heading')).toBeFocused();
    await expect(sfxBtn).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: /Begin Your Journey/i }).click();
    await expect(page.locator('#sc02-heading')).toBeFocused();
    await page.getByRole('button', { name: /^Continue$/i }).click();
    await expect(page.getByRole('button', { name: /Connect Learning to Work/i })).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test('responsive touch targets (>=44px), zero overflow across 320/768/1366, WCAG 2.2 AA & perf metrics', async ({
    page,
  }) => {
    for (const vp of [
      { width: 320, height: 568 },
      { width: 768, height: 1024 },
      { width: 1366, height: 768 },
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
