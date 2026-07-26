import { execFile } from 'node:child_process';
import { mkdir, readdir, stat } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { promisify } from 'node:util';

import { expect, test } from '@playwright/test';

import { assetRegistry } from '../../src/assets/registry';

const runFile = promisify(execFile);
const reviewArtifactsDirectory = resolve(
  process.cwd(),
  '.superpowers/sdd/2026-07-26-mobile-axis-cta-separation-polish-plan/review-artifacts',
);
const reviewArtifactNames = [
  'signal-lens-mobile-hero.png',
  'signal-lens-mobile-scrolled.png',
  'signal-lens-mobile-reduced-motion.png',
  'signal-lens-mobile-320-hero.png',
] as const;

const capture = async (page: import('@playwright/test').Page, filename: string) => {
  await page.screenshot({
    animations: 'allow',
    caret: 'hide',
    path: join(reviewArtifactsDirectory, filename),
  });
};

test('captures the approved mobile axis review states inside the ignored SDD workspace', async ({
  page,
}) => {
  test.setTimeout(60_000);
  await mkdir(reviewArtifactsDirectory, { recursive: true });
  await page.clock.install({ time: new Date('2026-07-26T00:00:00Z') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/visual-lab/signal-lens');
  await page.clock.fastForward(12_000);
  await expect(page.locator('[data-signal-lens-hero]')).toHaveAttribute(
    'data-signal-lens-entrance',
    'complete',
  );
  await capture(page, 'signal-lens-mobile-hero.png');

  await page.evaluate(() => window.scrollTo(0, 480));
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await capture(page, 'signal-lens-mobile-scrolled.png');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('[data-signal-lens-hero]')).toHaveAttribute(
    'data-signal-lens-entrance',
    'complete',
  );
  await capture(page, 'signal-lens-mobile-reduced-motion.png');

  await page.setViewportSize({ width: 320, height: 844 });
  await page.reload();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('[data-signal-lens-hero]')).toHaveAttribute(
    'data-signal-lens-entrance',
    'complete',
  );
  await capture(page, 'signal-lens-mobile-320-hero.png');

  const publicFiles = await readdir(join(process.cwd(), 'public'), { recursive: true });
  const artifactNames = new Set(reviewArtifactNames);

  for (const filename of reviewArtifactNames) {
    const artifactPath = join(reviewArtifactsDirectory, filename);

    expect((await stat(artifactPath)).size, `${filename} must be non-empty`).toBeGreaterThan(0);
    await expect(runFile('git', ['check-ignore', '--quiet', artifactPath])).resolves.toBeDefined();
  }

  expect(publicFiles.some((file) => artifactNames.has(basename(file)))).toBe(false);
  expect(assetRegistry.some((asset) => artifactNames.has(basename(asset.filePath ?? '')))).toBe(
    false,
  );
});
