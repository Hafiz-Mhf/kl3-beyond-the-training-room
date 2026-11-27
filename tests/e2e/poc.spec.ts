import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:/Users/LENOVO/.gemini/antigravity/brain/27d11d9c-4649-4aff-b771-4e685f78653a/scratch/v3-i18n-screenshots';

test.describe('MRANTI KL3 Full 8-Scene Acceptance Suite (ENG + BM)', () => {
  test('full 8-scene click + keyboard journey in ENG, carry-over SC06->SC07, zero outbound requests, axe-core AA clean', async ({
    page,
  }) => {
    fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (!url.startsWith('http://127.0.0.1:4173') && !url.startsWith('data:')) {
        externalRequests.push(url);
      }
    });

    const assertAxeClean = async () => {
      const axe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
        .analyze();
      expect(
        axe.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? '')),
      ).toEqual([]);
    };

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    // SC01 ENG (sealed centered gate + capture mid-open doors)
    await expect(page.getByRole('heading', { name: /Beyond the Training Room/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-gate-closed.png'), fullPage: true });
    await assertAxeClean();
    await page.getByRole('button', { name: /Begin Your Journey/i }).click();
    await page.waitForTimeout(320);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-gate-opening.png'), fullPage: true });

    // SC02
    await expect(page.getByRole('heading', { name: /Training is just the start/i })).toBeVisible();
    await page.getByRole('button', { name: /Apply/i }).click();
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC03 (capture pre-connect affordance + locked bottom hint)
    await expect(page.getByRole('heading', { name: /Knowing ≠ Doing/i })).toBeVisible();
    await expect(page.getByText(/Click "Connect Learning to Work" above to continue/i)).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc03-affordance.png'), fullPage: true });
    await page.getByRole('button', { name: /Connect Learning to Work/i }).click();
    await expect(page.getByText(/Kirkpatrick Level 3 \(KL3\)/i)).toBeVisible();
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC04 Make Your Move (capture pre-pick A/B affordances + locked hint)
    await expect(page.getByRole('heading', { name: /Pick your next move/i })).toBeVisible();
    await expect(page.getByText(/Choose one option below:/i)).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-affordance.png'), fullPage: true });
    await page.getByRole('button', { name: /Brief teammates on floor evacuation/i }).click();
    await expect(page.getByText(/Spot on — that's KL3 in action/i)).toBeVisible();
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC05 3D Flip + Month 1-3
    await expect(
      page.getByRole('heading', { name: /3 quick questions\. Honest answers only/i }),
    ).toBeVisible();
    await page.getByRole('button', { name: /Learn: What did you pick up/i }).click();
    await page.getByRole('button', { name: /Month 2/i }).click();
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC06 Email -> Details (External) -> Questions (No, Yes) -> Handoff
    await page.getByRole('button', { name: /Open Simulated Form/i }).click();
    await page.getByRole('button', { name: /External Training/i }).click();
    await page.getByRole('button', { name: /^Next$/i }).click();
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'sc06-q2q3-affordance.png'),
      fullPage: true,
    });
    const noButtons = page.getByRole('button', { name: /^No$/i });
    const yesButtons = page.getByRole('button', { name: /^Yes$/i });
    await noButtons.nth(0).click();
    await yesButtons.nth(1).click();
    await page.getByRole('button', { name: /Submit Simulation/i }).click();
    await page.getByRole('button', { name: /Continue to Supervisor POV/i }).click();

    // SC07 Supervisor POV
    await expect(page.getByText(/A task is assigned to you\./i)).toBeVisible();
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'sc07-viewtask-affordance.png'),
      fullPage: true,
    });
    await assertAxeClean();
    await page.getByRole('button', { name: /^View Task$/i }).click();
    await expect(page.getByText(/have not had a safety drill/i)).toBeVisible();
    await assertAxeClean();
    await page.getByRole('button', { name: /Review Responsibilities/i }).click();
    await expect(page.getByText(/Supervisor Validation Responsibilities/i)).toBeVisible();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC08 Closing + Keyboard Replay
    await expect(page.getByRole('heading', { name: /Make Learning Count/i })).toBeVisible();
    await assertAxeClean();
    await page.getByRole('button', { name: /Replay Experience/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: /Begin Your Journey/i })).toBeVisible();

    expect(externalRequests).toEqual([]);
  });

  test('full BM localization walkthrough, lang="ms", Replay preserves BM, and 320px mobile zero overflow', async ({
    page,
  }) => {
    fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');

    // Switch to BM on SC01
    await page.getByRole('button', { name: /Tukar ke Bahasa Melayu/i }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ms');
    await expect(page.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-bm-desktop.png'), fullPage: true });

    await page.getByRole('button', { name: /Mula Sekarang/i }).click();
    await expect(page.getByRole('heading', { name: /Latihan baru permulaan/i })).toBeVisible();

    // Clicking MRANTI logo from SC02 returns to home (SC01) and preserves BM
    await page.getByRole('button', { name: /Kembali ke halaman utama/i }).click();
    await expect(page.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ms');
    await page.getByRole('button', { name: /Mula Sekarang/i }).click();
    await expect(page.getByRole('heading', { name: /Latihan baru permulaan/i })).toBeVisible();

    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Tahu ≠ Buat/i })).toBeVisible();
    await page.getByRole('button', { name: /Sambung Ilmu ke Kerja/i }).click();
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Pilih langkah kerja anda/i })).toBeVisible();
    // Reload on SC04 must preserve exact scene and BM locale (not reset to home)
    await page.reload();
    await expect(page.getByRole('heading', { name: /Pilih langkah kerja anda/i })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ms');
    await page.getByRole('button', { name: /Kongsikan laluan kecemasan/i }).click();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-bm-desktop.png'), fullPage: true });
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(
      page.getByRole('heading', { name: /3 soalan ringkas\. Jawab dengan jujur/i }),
    ).toBeVisible();
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await page.getByRole('button', { name: /Buka Borang Simulasi/i }).click();
    await page.getByRole('button', { name: /^Seterusnya$/i }).click();
    await page.getByRole('button', { name: /Yes \/ Ya/i }).nth(0).click();
    await page.getByRole('button', { name: /No \/ Tidak/i }).nth(1).click();
    await page.getByRole('button', { name: /Hantar Simulasi/i }).click();
    await page.getByRole('button', { name: /Lihat Perspektif Pengurus/i }).click();
    await page.getByRole('button', { name: /^View Task$/i }).click();
    await page.getByRole('button', { name: /Lihat Peranan Pengurus/i }).click();
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Jadikan Ilmu Bermakna/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc08-bm-desktop.png'), fullPage: true });

    // Replay preserves BM
    await page.getByRole('button', { name: /Ulang Semula Panduan/i }).click();
    await expect(page.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeVisible();

    // 320px mobile overflow check in BM
    await page.setViewportSize({ width: 320, height: 568 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-bm-mobile.png'), fullPage: true });

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    expect(
      axe.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? '')),
    ).toEqual([]);
  });

  test('built dist bundle contains no private Jotform URLs or personal MRANTI emails', () => {
    const distDir = path.resolve(process.cwd(), 'dist');
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(html|js|css)$/.test(entry.name)) files.push(full);
      }
    };
    walk(distDir);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/mranti\.jotform\.com/i);
      expect(content).not.toMatch(/\b(?!noreply@)[a-z0-9._%+-]+@mranti\.my\b/i);
    }
  });
});
