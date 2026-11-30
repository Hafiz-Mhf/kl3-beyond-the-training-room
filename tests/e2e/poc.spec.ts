import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const ARTIFACT_DIR = path.resolve(process.cwd(), 'test-results', 'v2-light-screenshots');

test.describe('MRANTI KL3 Full 6-Scene Acceptance Suite (ENG + BM)', () => {
  test('full 6-scene click + keyboard journey in ENG, carry-over SC05->SC06, zero outbound requests, axe-core AA clean', async ({
    page,
  }) => {
    test.setTimeout(60_000);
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

    // SC01 ENG (sealed centered gate + capture Dynamic Music Island expanded + mid-open doors)
    await expect(page.getByRole('heading', { name: /Beyond the Training Room/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-desktop.png'), fullPage: true });
    await assertAxeClean();
    await page.getByRole('button', { name: /Open music player: Lighthouse/i }).click();
    await expect(page.getByRole('region', { name: /Background music player/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'music-island-desktop.png') });
    await assertAxeClean();
    await page.getByRole('button', { name: /Close music player/i }).click();
    await page.getByRole('button', { name: /Begin Your Journey/i }).click();
    await page.waitForTimeout(320);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-gate-opening.png'), fullPage: true });

    // SC02 (carries plain-language KL3 definition) -> direct transition to SC04
    await expect(page.getByRole('heading', { name: /The Learning Journey/i })).toBeVisible();
    await expect(page.getByText(/Kirkpatrick Level 3 \(KL3\)/i)).toBeVisible();
    await page.getByRole('button', { name: /Apply/i }).click();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc02-desktop.png'), fullPage: true });
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC04 Direct Workplace Examples (capture train mid-glide between Station 2 -> Station 3) -> SC05
    await expect(page.getByRole('heading', { name: /Learning in Action/i })).toBeVisible();
    await page.waitForTimeout(360);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'train-mid-glide.png') });
    await page.waitForTimeout(600);
    await expect(
      page.getByText(/Learning can be demonstrated in various ways such as the following:/i),
    ).toBeVisible();
    await expect(
      page.getByText(/share the correct emergency evacuation procedures with your teammates/i),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-desktop.png'), fullPage: true });
    await page.getByRole('button', { name: /Work Improvement/i }).click();
    await expect(
      page.getByText(/improve your department's emergency evacuation checklist/i),
    ).toBeVisible();
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC05 Self-Assessment by Employee -> Details (External) -> Assessment Questions -> Submission
    await expect(page.getByRole('heading', { name: /Self-Assessment by Employee/i })).toBeVisible();
    await expect(
      page.getByText(/Three months after completing a training programme registered by Talent Development/i),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc05-email-desktop.png'), fullPage: true });
    await page.getByRole('button', { name: /Open Simulated Form/i }).click();
    await page.getByRole('button', { name: /External Training/i }).click();
    await page.getByRole('button', { name: /^Next$/i }).click();
    await expect(page.getByText(/Every change matters, whether big or small\./i)).toBeVisible();
    await expect(page.getByText(/Tip \(Learn\):/i)).toBeVisible();
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'sc05-questions-desktop.png'),
      fullPage: true,
    });
    const noButtons = page.getByRole('button', { name: /^No$/i });
    const yesButtons = page.getByRole('button', { name: /^Yes$/i });
    await noButtons.nth(0).click();
    await yesButtons.nth(1).click();
    await page.getByRole('button', { name: /Submit Simulation/i }).click();
    await page.getByRole('button', { name: /Continue to Supervisor Evaluation/i }).click();

    // SC06 Supervisor Evaluation
    await expect(page.getByRole('heading', { name: /Supervisor Evaluation/i })).toBeVisible();
    await expect(page.getByText(/A task is assigned to you\./i)).toBeVisible();
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'sc06-desktop.png'),
      fullPage: true,
    });
    await assertAxeClean();
    await page.getByRole('button', { name: /^View Task$/i }).click();
    await expect(page.getByText(/have not had a safety drill/i)).toBeVisible();
    await assertAxeClean();
    await page.getByRole('button', { name: /Review Responsibilities/i }).click();
    await expect(page.getByText(/Supervisor Evaluation Responsibilities/i)).toBeVisible();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC07 Closing + Keyboard Replay
    await expect(page.getByRole('heading', { name: /Make Learning Count/i })).toBeVisible();
    await expect(
      page.getByText(/Every change matters\. Even small improvements in your behaviour/i),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc07-desktop.png'), fullPage: true });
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
    await expect(page.getByRole('heading', { name: /Perjalanan Pembelajaran/i })).toBeVisible();

    // Clicking MRANTI logo from SC02 returns to home (SC01) and preserves BM
    await page.getByRole('button', { name: /Kembali ke halaman utama/i }).click();
    await expect(page.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ms');
    await page.getByRole('button', { name: /Mula Sekarang/i }).click();
    await expect(page.getByRole('heading', { name: /Perjalanan Pembelajaran/i })).toBeVisible();
    await expect(page.getByText(/Kirkpatrick Tahap 3 \(KL3\)/i)).toBeVisible();

    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Ilmu Dalam Tindakan/i })).toBeVisible();
    await expect(
      page.getByText(/Pembelajaran boleh ditunjukkan melalui pelbagai cara seperti berikut:/i),
    ).toBeVisible();
    // Reload on SC04 must preserve exact scene and BM locale (not reset to home)
    await page.reload();
    await expect(page.getByRole('heading', { name: /Ilmu Dalam Tindakan/i })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ms');
    await expect(
      page.getByText(/berkongsi prosedur evakuasi kecemasan yang betul/i),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-bm-desktop.png'), fullPage: true });
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Penilaian Kendiri oleh Staf/i })).toBeVisible();
    await page.getByRole('button', { name: /Buka Borang Simulasi/i }).click();
    await page.getByRole('button', { name: /^Seterusnya$/i }).click();
    await page.getByRole('button', { name: /Yes \/ Ya/i }).nth(0).click();
    await page.getByRole('button', { name: /No \/ Tidak/i }).nth(1).click();
    await page.getByRole('button', { name: /Hantar Simulasi/i }).click();
    await page.getByRole('button', { name: /Teruskan ke Penilaian oleh Penyelia/i }).click();
    await expect(page.getByRole('heading', { name: /Penilaian oleh Penyelia/i })).toBeVisible();
    await page.getByRole('button', { name: /^View Task$/i }).click();
    await page.getByRole('button', { name: /Lihat Peranan Penyelia/i }).click();
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Jadikan Ilmu Bermakna/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc07-bm-desktop.png'), fullPage: true });

    // Replay preserves BM
    await page.getByRole('button', { name: /Ulang Semula Panduan/i }).click();
    await expect(page.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeVisible();

    // 320px mobile overflow check in BM (SC01 and SC02 with KL3 definition)
    await page.setViewportSize({ width: 320, height: 568 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-bm-mobile.png'), fullPage: true });
    await page.getByRole('button', { name: /Mula Sekarang/i }).click();
    await expect(page.getByText(/Kirkpatrick Tahap 3 \(KL3\)/i)).toBeVisible();
    const sc02BmOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(sc02BmOverflow).toBe(false);

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    expect(
      axe.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? '')),
    ).toEqual([]);
  });

  test('mobile (390x844) renders prominent h1 below sticky header and SC02/SC04 inline accordions with retained state', async ({
    page,
  }) => {
    fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // SC01 vertical balance check on 390x844 portrait
    const headerBox = await page.locator('header').boundingBox();
    const footerBox = await page.locator('footer').boundingBox();
    const sc01HeadingBox = await page.locator('#sc01-heading').boundingBox();
    const sc01CtaBox = await page.getByRole('button', { name: /Begin Your Journey/i }).boundingBox();
    const topGap = sc01HeadingBox!.y - headerBox!.height;
    const bottomGap = footerBox!.y - (sc01CtaBox!.y + sc01CtaBox!.height);
    expect(topGap).toBeGreaterThanOrEqual(16);
    expect(Math.abs(topGap - bottomGap)).toBeLessThanOrEqual(40);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-mobile-390.png') });
    await page.getByRole('button', { name: /Open music player: Lighthouse/i }).click();
    await expect(page.getByRole('region', { name: /Background music player/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'music-island-mobile-390.png') });
    await page.getByRole('button', { name: /Close music player/i }).click();

    // SC01 landscape (844x390) zero clipping & zero horizontal overflow
    await page.setViewportSize({ width: 844, height: 390 });
    const landHeaderBox = await page.locator('header').boundingBox();
    const landHeadingBox = await page.locator('#sc01-heading').boundingBox();
    expect(landHeadingBox!.y).toBeGreaterThanOrEqual((landHeaderBox?.height ?? 0) - 2);
    const landOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(landOverflow).toBe(false);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-mobile-landscape.png') });

    // Return to 390x844 portrait for SC02 & SC04 checks
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: /Begin Your Journey/i }).click();
    const sc02Heading = page.locator('#sc02-heading');
    await expect(sc02Heading).toBeVisible();
    await expect(page.getByText(/Step 2 of 6/i)).toBeVisible();
    await expect(page.getByText(/Kirkpatrick Level 3 \(KL3\)/i)).toBeVisible();
    const sc02Box = await sc02Heading.boundingBox();
    expect(sc02Box!.y).toBeGreaterThanOrEqual((headerBox?.height ?? 0) - 2);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc02-mobile-390.png') });

    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC04 mobile inline accordion checks (Step 3 of 6)
    const sc04Heading = page.locator('#sc04-heading');
    await expect(sc04Heading).toBeVisible();
    await expect(page.getByText(/Step 3 of 6/i)).toBeVisible();
    const sc04Box = await sc04Heading.boundingBox();
    expect(sc04Box!.y).toBeGreaterThanOrEqual((headerBox?.height ?? 0) - 2);
    await expect(page.locator('button[aria-expanded="true"]')).toHaveCount(1);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-mobile-390.png') });

    // Switch across areas in compact mobile accordion
    await expect(
      page.getByText(/share the correct emergency evacuation procedures with your teammates/i),
    ).toBeVisible();
    await page.getByRole('button', { name: /Work Improvement/i }).click();
    await expect(page.locator('button[aria-expanded="true"]')).toHaveCount(1);
    await expect(
      page.getByText(/improve your department's emergency evacuation checklist/i),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-mobile-work-expanded.png') });

    // Switch back to Knowledge Sharing
    await page.getByRole('button', { name: /Knowledge Sharing/i }).click();
    await expect(
      page.getByText(/share the correct emergency evacuation procedures with your teammates/i),
    ).toBeVisible();

    // Advance directly to SC05 -> SC06 -> SC07 and capture all remaining mobile screenshots
    await page.getByRole('button', { name: /^Continue$/i }).click();
    await expect(page.getByRole('heading', { name: /Self-Assessment by Employee/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc05-email-mobile-390.png') });

    await page.getByRole('button', { name: /Open Simulated Form/i }).click();
    await page.getByRole('button', { name: /^Next$/i }).click();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc05-questions-mobile-390.png') });
    await page.getByRole('button', { name: /^Yes$/i }).nth(0).click();
    await page.getByRole('button', { name: /^Yes$/i }).nth(1).click();
    await page.getByRole('button', { name: /Submit Simulation/i }).click();
    await page.getByRole('button', { name: /Continue to Supervisor Evaluation/i }).click();

    await expect(page.getByRole('heading', { name: /Supervisor Evaluation/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc06-mobile-390.png') });
    await page.getByRole('button', { name: /^View Task$/i }).click();
    await page.getByRole('button', { name: /Review Responsibilities/i }).click();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    await expect(page.getByRole('heading', { name: /Make Learning Count/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc07-mobile-390.png') });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });

  test('built dist bundle omits dormant SC03Bridge chunk and contains no private Jotform URLs or personal MRANTI emails', () => {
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
      expect(path.basename(file)).not.toMatch(/SC03Bridge/i);
      const content = fs.readFileSync(file, 'utf8');
      if (path.basename(file) === 'index.html') {
        expect(content).not.toMatch(/\b7-scene\b/i);
      }
      expect(content).not.toMatch(/mranti\.jotform\.com/i);
      expect(content).not.toMatch(/\b(?!noreply@)[a-z0-9._%+-]+@mranti\.my\b/i);
    }
  });
});
