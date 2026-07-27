import { execFile } from 'node:child_process';
import { mkdir, readdir, rename, rm, stat } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { promisify } from 'node:util';

import { expect } from '@playwright/test';

import { assetRegistry } from '../../src/assets/registry';

const runFile = promisify(execFile);

export const reviewArtifactsDirectory = resolve(
  process.cwd(),
  '.superpowers/sdd/2026-07-27-oh01-desktop-girlfriend-publication-implementation-plan/review-artifacts',
);

export const requiredHomepageReviewArtifactNames = [
  'homepage-1440-hero-initial.png',
  'homepage-1440-hero-mid.png',
  'homepage-1440-hero-stable.png',
  'homepage-1440-first-scroll.png',
  'homepage-1440-main-sections.png',
  'homepage-1440-footer.png',
  'homepage-1440-en-published-records.png',
  'homepage-1440-zh-published-records.png',
  'homepage-1024-hero-stable.png',
  'homepage-1024-first-scroll.png',
  'homepage-390-hero-stable.png',
  'homepage-390-first-scroll.png',
  'homepage-390-about-contact.png',
  'homepage-320-hero.png',
  'homepage-320-no-overflow.png',
  'homepage-1440-reduced-motion.png',
  'homepage-390-reduced-motion.png',
  'observation-1440.png',
  'field-note-1440.png',
  'homepage-desktop-scroll.webm',
  'homepage-mobile-scroll.webm',
] as const;

const artifactPath = (filename: (typeof requiredHomepageReviewArtifactNames)[number]) =>
  join(reviewArtifactsDirectory, filename);

export async function captureHomepageArtifact(
  page: import('@playwright/test').Page,
  filename: (typeof requiredHomepageReviewArtifactNames)[number],
) {
  await mkdir(reviewArtifactsDirectory, { recursive: true });
  await page.screenshot({ animations: 'allow', caret: 'hide', path: artifactPath(filename) });
}

export async function recordHomepageScrollArtifact(
  browser: import('@playwright/test').Browser,
  filename: 'homepage-desktop-scroll.webm' | 'homepage-mobile-scroll.webm',
  viewport: { width: number; height: number },
) {
  const recordingDirectory = join(reviewArtifactsDirectory, '.recording-staging');
  const destination = artifactPath(filename);

  await mkdir(recordingDirectory, { recursive: true });
  await rm(destination, { force: true });

  const context = await browser.newContext({
    recordVideo: { dir: recordingDirectory, size: viewport },
    viewport,
  });
  const page = await context.newPage();
  const video = page.video();

  if (!video) {
    throw new Error('Expected Playwright to create a Homepage review recording.');
  }

  await page.goto('/en');
  await page.evaluate(async () => document.fonts.ready);
  const height = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  for (const position of [0, height * 0.2, height * 0.45, height * 0.7, height]) {
    await page.evaluate((nextPosition) => window.scrollTo(0, nextPosition), position);
    await page.waitForTimeout(450);
  }

  await context.close();
  await rename(await video.path(), destination);
}

export async function assertHomepageReviewArtifactBoundary() {
  const publicFiles = await readdir(join(process.cwd(), 'public'), { recursive: true });
  const artifactNames = new Set<string>(requiredHomepageReviewArtifactNames);

  for (const filename of requiredHomepageReviewArtifactNames) {
    const path = artifactPath(filename);
    const portablePath = path.replaceAll('\\', '/');
    expect(portablePath).toContain(
      '.superpowers/sdd/2026-07-27-oh01-desktop-girlfriend-publication-implementation-plan/review-artifacts',
    );
    expect(portablePath).not.toContain('/public/assets/');
    expect((await stat(path)).size, `${filename} must be non-empty`).toBeGreaterThan(0);
    await expect(runFile('git', ['check-ignore', '--quiet', path])).resolves.toBeDefined();
  }

  expect(publicFiles.some((file) => artifactNames.has(basename(file)))).toBe(false);
  expect(assetRegistry.some((asset) => artifactNames.has(basename(asset.filePath ?? '')))).toBe(
    false,
  );
}
