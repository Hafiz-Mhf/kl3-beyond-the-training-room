import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const ARTIFACT_DIR = path.resolve(process.cwd(), 'test-results', 'v2-light-screenshots');

test.describe('MRANTI KL3 Full 7-Scene Acceptance Suite (ENG + BM)', () => {
  test('full 7-scene click + keyboard journey in ENG, zero outbound requests, axe-core AA clean', async ({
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
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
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

    // MODEL (The Kirkpatrick Model) -> SC02 (The Learning Journey) -> SC04
    await expect(page.getByRole('heading', { name: /The Kirkpatrick Model/i })).toBeVisible();
    await expect(page.getByText(/^Our focus$/i)).toBeVisible();
    await expect(page.getByRole('heading', { name: /^Level 3 at MRANTI$/i })).toBeVisible();
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'model-desktop.png'), fullPage: true });
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC02 (The Learning Journey — strict text-only update) -> direct transition to SC04
    await expect(page.getByRole('heading', { name: /The Learning Journey/i })).toBeVisible();
    await expect(
      page.getByText(
        /At MRANTI, Kirkpatrick Level 3 \(KL3\) measures your on-the-job learning application over a 3-month period following formal training\./i,
      ),
    ).toBeVisible();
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
      page.getByText(/share practical message-structuring tips with your teammates/i),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-desktop.png'), fullPage: true });
    await page.getByRole('button', { name: /Work Improvement/i }).click();
    await expect(
      page.getByText(/streamline your department's project update template/i),
    ).toBeVisible();
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC05 Employee Self-Assessment -> Email-only view (Jotform simulation hidden behind feature flag)
    await expect(page.getByRole('heading', { name: /Employee Self-Assessment/i })).toBeVisible();
    await expect(
      page.getByText(/Look out for the KL3 notification email from the Talent Development team/),
    ).toBeVisible();
    await expect(page.getByText(/Sample Email · For Reference Only/i)).toBeVisible();
    await expect(page.getByRole('tablist')).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Preview Jotform Assessment/i })).toHaveCount(0);
    await expect(page.getByText(/Next step after receiving your email/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /^Continue$/i })).toBeEnabled();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc05-email-desktop.png'), fullPage: true });
    await assertAxeClean();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC06 Supervisor Evaluation -> Single-page anonymised notification screenshot
    await expect(page.getByRole('heading', { name: /Supervisor Evaluation/i })).toBeVisible();
    await expect(
      page.getByRole('img', { name: /Anonymised Jotform email notification/i }),
    ).toBeVisible();
    await expect(page.getByText(/A task is assigned to you\./i)).toBeVisible();
    await expect(page.getByText(/^Within 3 days$/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /^View Task$/i })).toHaveCount(0);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'sc06-desktop.png'),
      fullPage: true,
    });
    await assertAxeClean();
    // Optional accessible enlargement modal opens via screenshot click, passes axe-core while open, and restores focus on Escape
    const screenshotZoomBtn = page.getByRole('button', {
      name: /View supervisor email notification in full size/i,
    });
    await screenshotZoomBtn.click();
    await expect(
      page.getByRole('dialog', { name: /Full-size supervisor email notification preview/i }),
    ).toBeVisible();
    await assertAxeClean();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(screenshotZoomBtn).toBeFocused();
    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC07 Closing + Keyboard Replay
    await expect(page.getByRole('heading', { name: /Make Learning Count/i })).toBeVisible();
    await expect(page.getByText(/^Every change matters$/i)).toBeVisible();
    await expect(
      page.getByText(
        /Even small improvements in your behaviour or work practices resulting from the training you attended count/i,
      ),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc07-desktop.png'), fullPage: true });
    await assertAxeClean();
    await page.getByRole('button', { name: /Restart Journey/i }).focus();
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
    await expect(page.getByRole('heading', { name: /Model Kirkpatrick/i })).toBeVisible();
    await expect(page.getByText(/^Fokus kita$/i)).toBeVisible();

    // Clicking MRANTI logo from MODEL returns to home (SC01) and preserves BM
    await page.getByRole('button', { name: /Kembali ke halaman utama/i }).click();
    await expect(page.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ms');
    await page.getByRole('button', { name: /Mula Sekarang/i }).click();
    await expect(page.getByRole('heading', { name: /Model Kirkpatrick/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'model-bm-desktop.png'), fullPage: true });
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Perjalanan Pembelajaran/i })).toBeVisible();
    await expect(page.getByText(/Separuh hari – 5 hari/i)).toBeVisible();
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
      page.getByText(/berkongsi panduan praktikal untuk menyusun mesej/i),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-bm-desktop.png'), fullPage: true });
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Penilaian Kendiri Staf/i })).toBeVisible();
    await expect(page.getByText(/Contoh E-mel · Untuk Rujukan Sahaja/i)).toBeVisible();
    await expect(page.getByText(/Dear Employee,/i)).toBeVisible();
    await expect(page.getByText(/pengurus anda akan menerima e-mel pemberitahuan/i)).toBeVisible();
    await expect(page.getByRole('tablist')).toHaveCount(0);
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Penilaian oleh Pengurus/i })).toBeVisible();
    await expect(page.getByText(/^Dalam tempoh 3 hari$/i)).toBeVisible();
    await page.getByRole('button', { name: /^Teruskan$/i }).click();

    await expect(page.getByRole('heading', { name: /Jadikan Pembelajaran Bermakna/i })).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc07-bm-desktop.png'), fullPage: true });

    // Replay preserves BM
    await page.getByRole('button', { name: /Mulakan Semula/i }).click();
    await expect(page.getByRole('heading', { name: /Dari Teori ke Praktik/i })).toBeVisible();

    // 320px mobile overflow check in BM (SC01, MODEL, and SC02)
    await page.setViewportSize({ width: 320, height: 568 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc01-bm-mobile.png'), fullPage: true });
    await page.getByRole('button', { name: /Mula Sekarang/i }).click();
    await expect(page.getByRole('heading', { name: /Model Kirkpatrick/i })).toBeVisible();
    const modelBmOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(modelBmOverflow).toBe(false);
    await page.getByRole('button', { name: /^Teruskan$/i }).click();
    await expect(page.getByText(/Separuh hari – 5 hari/i)).toBeVisible();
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

    // Return to 390x844 portrait for MODEL, SC02 & SC04 checks
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: /Begin Your Journey/i }).click();
    const modelHeading = page.locator('#model-heading');
    await expect(modelHeading).toBeVisible();
    await expect(page.getByText(/Step 2 of 7/i)).toBeVisible();
    await expect(page.getByText(/^Our focus$/i)).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'model-mobile-390.png') });
    await page.getByRole('button', { name: /^Continue$/i }).click();

    const sc02Heading = page.locator('#sc02-heading');
    await expect(sc02Heading).toBeVisible();
    await expect(page.getByText(/Step 3 of 7/i)).toBeVisible();
    await expect(page.getByText(/Half day – 5 days/i)).toBeVisible();
    const sc02Box = await sc02Heading.boundingBox();
    expect(sc02Box!.y).toBeGreaterThanOrEqual((headerBox?.height ?? 0) - 2);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc02-mobile-390.png') });

    await page.getByRole('button', { name: /^Continue$/i }).click();

    // SC04 mobile inline accordion checks (Step 4 of 7)
    const sc04Heading = page.locator('#sc04-heading');
    await expect(sc04Heading).toBeVisible();
    await expect(page.getByText(/Step 4 of 7/i)).toBeVisible();
    const sc04Box = await sc04Heading.boundingBox();
    expect(sc04Box!.y).toBeGreaterThanOrEqual((headerBox?.height ?? 0) - 2);
    await expect(page.locator('button[aria-expanded="true"]')).toHaveCount(1);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-mobile-390.png') });

    // Switch across areas in compact mobile accordion
    await expect(
      page.getByText(/share practical message-structuring tips with your teammates/i),
    ).toBeVisible();
    await page.getByRole('button', { name: /Work Improvement/i }).click();
    await expect(page.locator('button[aria-expanded="true"]')).toHaveCount(1);
    await expect(
      page.getByText(/streamline your department's project update template/i),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc04-mobile-work-expanded.png') });

    // Switch back to Knowledge Sharing
    await page.getByRole('button', { name: /Knowledge Sharing/i }).click();
    await expect(
      page.getByText(/share practical message-structuring tips with your teammates/i),
    ).toBeVisible();

    // Advance directly to SC05 -> SC06 -> SC07 and capture all remaining mobile screenshots
    await page.getByRole('button', { name: /^Continue$/i }).click();
    await expect(page.getByRole('heading', { name: /Employee Self-Assessment/i })).toBeVisible();
    await expect(page.getByRole('tablist')).toHaveCount(0);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc05-email-mobile-390.png') });
    await page.getByRole('button', { name: /^Continue$/i }).click();

    await expect(page.getByRole('heading', { name: /Supervisor Evaluation/i })).toBeVisible();
    await expect(
      page.getByRole('img', { name: /Anonymised Jotform email notification/i }),
    ).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sc06-mobile-390.png') });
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
      expect(path.basename(file)).not.toMatch(/supervisor_email_original/i);
      const content = fs.readFileSync(file, 'utf8');
      if (path.basename(file) === 'index.html') {
        expect(content).not.toMatch(/\b7-scene\b/i);
      }
      expect(content).not.toMatch(/mranti\.jotform\.com/i);
      expect(content).not.toMatch(/\b(?!noreply@|hanisahnabihah@)[a-z0-9._%+-]+@mranti\.my\b/i);
      expect(content).not.toMatch(/faruqi|saifuddin|mmvhhh/i);
    }
  });
});
