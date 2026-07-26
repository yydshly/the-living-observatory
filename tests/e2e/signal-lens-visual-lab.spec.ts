import { execFile } from 'node:child_process';
import { mkdir, readdir, rename, rm, stat } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { promisify } from 'node:util';

import { expect, test } from '@playwright/test';

import { assetRegistry } from '../../src/assets/registry';
import {
  requiredReviewArtifactNames,
  reviewArtifactsDirectory,
} from './signal-lens-review-artifacts';

const runFile = promisify(execFile);

const reviewArtifactPath = (filename: string) => join(reviewArtifactsDirectory, filename);

async function captureReviewArtifact(page: import('@playwright/test').Page, filename: string) {
  await mkdir(reviewArtifactsDirectory, { recursive: true });
  await page.screenshot({
    animations: 'allow',
    caret: 'hide',
    path: reviewArtifactPath(filename),
  });
}

async function recordReviewArtifact(
  browser: import('@playwright/test').Browser,
  filename: string,
  viewport: { width: number; height: number },
  record: (page: import('@playwright/test').Page) => Promise<void>,
) {
  const recordingDirectory = join(reviewArtifactsDirectory, '.recording-staging');
  const targetPath = reviewArtifactPath(filename);

  await mkdir(recordingDirectory, { recursive: true });
  await rm(targetPath, { force: true });

  const context = await browser.newContext({
    recordVideo: { dir: recordingDirectory, size: viewport },
    viewport,
  });
  const page = await context.newPage();
  const video = page.video();

  if (!video) {
    throw new Error('Expected Playwright to create an inline review recording.');
  }

  await record(page);
  await context.close();
  await rename(await video.path(), targetPath);
}

async function assertReviewArtifactBoundary() {
  const artifactPaths = requiredReviewArtifactNames.map(reviewArtifactPath);
  const publicFiles = await readdir(join(process.cwd(), 'public'), { recursive: true });

  for (const artifactPath of artifactPaths) {
    expect(
      (await stat(artifactPath)).size,
      `${basename(artifactPath)} must be non-empty`,
    ).toBeGreaterThan(0);
    await expect(runFile('git', ['check-ignore', '--quiet', artifactPath])).resolves.toBeDefined();
  }

  const artifactNames = new Set(requiredReviewArtifactNames);

  expect(publicFiles.some((file) => artifactNames.has(basename(file)))).toBe(false);
  expect(assetRegistry.some((asset) => artifactNames.has(basename(asset.filePath ?? '')))).toBe(
    false,
  );
}

async function startAtStableEntranceFrame(page: import('@playwright/test').Page) {
  await page.clock.install({ time: new Date('2026-07-25T00:00:00Z') });
  await page.goto('/visual-lab/signal-lens');
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1_000);
  await page.reload();
  await page.evaluate(() => window.scrollTo(0, 0));
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
}

const requiredBox = (
  box: Awaited<ReturnType<import('@playwright/test').Locator['boundingBox']>>,
) => {
  if (!box) {
    throw new Error('Expected an element with a rendered bounding box.');
  }

  return box;
};

const boxesOverlap = (
  first: Awaited<ReturnType<import('@playwright/test').Locator['boundingBox']>>,
  second: Awaited<ReturnType<import('@playwright/test').Locator['boundingBox']>>,
) => {
  const firstBox = requiredBox(first);
  const secondBox = requiredBox(second);

  return (
    firstBox.x < secondBox.x + secondBox.width &&
    firstBox.x + firstBox.width > secondBox.x &&
    firstBox.y < secondBox.y + secondBox.height &&
    firstBox.y + firstBox.height > secondBox.y
  );
};

type PagePoint = { x: number; y: number };

const svgPathEndpoints = async (locator: import('@playwright/test').Locator) =>
  locator.evaluate((path) => {
    const svgPath = path as SVGPathElement;
    const matrix = svgPath.getScreenCTM();

    if (!matrix) {
      throw new Error('Expected an SVG path screen transform.');
    }

    const pointAt = (distance: number) => {
      const point = svgPath.getPointAtLength(distance);

      return {
        x: point.x * matrix.a + point.y * matrix.c + matrix.e + window.scrollX,
        y: point.x * matrix.b + point.y * matrix.d + matrix.f + window.scrollY,
      };
    };

    return { start: pointAt(0), end: pointAt(svgPath.getTotalLength()) };
  });

const pointDistance = (first: PagePoint, second: PagePoint) =>
  Math.hypot(first.x - second.x, first.y - second.y);

test.describe('Signal Lens visual lab', () => {
  test('routes visual review captures to the Task 1.13 ignored workspace', async ({
    browser,
  }, testInfo) => {
    void browser;
    const capturePath = testInfo.snapshotPath('signal-lens-capture-contract.png');

    expect(capturePath.replaceAll('\\', '/')).toContain(
      '.superpowers/sdd/2026-07-26-signal-lens-targeted-visual-revisions-plan/review-artifacts/signal-lens-capture-contract.png',
    );
  });

  test('captures approved visual acceptance states without exposing the lab publicly', async ({
    browser,
    page,
  }) => {
    test.setTimeout(90_000);

    await page.setViewportSize({ width: 1440, height: 900 });
    await startAtStableEntranceFrame(page);

    const hero = page.locator('[data-signal-lens-hero]');
    await expect(
      page.locator('main[data-route-shell="internal-signal-lens-visual-lab"]'),
    ).toBeAttached();
    await expect(page.locator('[data-feature-mount="signal-lens-visual-lab"]')).toBeAttached();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex.*nofollow/,
    );
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'capture');
    await captureReviewArtifact(page, 'signal-lens-desktop-initial.png');

    await page.clock.fastForward(4_000);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'method');
    await captureReviewArtifact(page, 'signal-lens-desktop-4s.png');

    await page.clock.fastForward(8_000);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'complete');
    await captureReviewArtifact(page, 'signal-lens-desktop-12s.png');

    await page.evaluate(() => window.scrollTo(0, 640));
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await captureReviewArtifact(page, 'signal-lens-desktop-scrolled.png');

    await page.setViewportSize({ width: 1024, height: 768 });
    await page.reload();
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'capture');
    await captureReviewArtifact(page, 'signal-lens-medium-hero.png');
    await page.evaluate(() => window.scrollTo(0, 480));
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await captureReviewArtifact(page, 'signal-lens-medium-scrolled.png');

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'capture');
    await captureReviewArtifact(page, 'signal-lens-mobile-hero.png');
    await page.evaluate(() => window.scrollTo(0, 480));
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await captureReviewArtifact(page, 'signal-lens-mobile-scrolled.png');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.reload();
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'complete');
    await captureReviewArtifact(page, 'signal-lens-desktop-reduced-motion.png');

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'complete');
    await captureReviewArtifact(page, 'signal-lens-mobile-reduced-motion.png');

    await recordReviewArtifact(
      browser,
      'signal-lens-desktop-hero-scroll.webm',
      { width: 1440, height: 900 },
      async (recordingPage) => {
        await recordingPage.goto('/visual-lab/signal-lens');
        await recordingPage.evaluate(async () => document.fonts.ready);
        await recordingPage.waitForTimeout(12_000);
        await recordingPage.mouse.wheel(0, 640);
        await recordingPage.waitForTimeout(1_000);
      },
    );

    await recordReviewArtifact(
      browser,
      'signal-lens-mobile-hero-scroll.webm',
      { width: 390, height: 844 },
      async (recordingPage) => {
        await recordingPage.goto('/visual-lab/signal-lens');
        await recordingPage.evaluate(async () => document.fonts.ready);
        await recordingPage.waitForTimeout(2_000);
        await recordingPage.mouse.wheel(0, 480);
        await recordingPage.waitForTimeout(1_000);
      },
    );

    await assertReviewArtifactBoundary();

    for (const publicRoute of ['/en', '/zh', '/en/index']) {
      const response = await page.goto(publicRoute);
      expect(response?.ok()).toBe(true);
      await expect(page.locator('a[href="/visual-lab/signal-lens"]')).toHaveCount(0);
    }
  });

  test('preserves approved desktop and mobile instrument anchors when motion is reduced', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');

    const instrument = page.locator('[data-signal-lens-instrument] svg');
    const slit = page.locator('[data-instrument-part="rectangular-slit"] rect');

    const desktopInstrument = requiredBox(await instrument.boundingBox());
    const desktopSlit = requiredBox(await slit.boundingBox());

    expect(desktopInstrument.x).toBeCloseTo(732, 0);
    expect(desktopInstrument.y).toBeCloseTo(96, 0);
    expect(Math.abs(desktopSlit.x + desktopSlit.width / 2 - 1015)).toBeLessThan(3);
    expect(Math.abs(desktopSlit.y - 405)).toBeLessThan(3);

    await page.setViewportSize({ width: 390, height: 844 });

    const mobileInstrument = requiredBox(await instrument.boundingBox());
    const mobileSlit = requiredBox(await slit.boundingBox());
    const mobileCopy = requiredBox(await page.locator('[data-signal-lens-copy]').boundingBox());
    const mobileActions = await page
      .locator('[data-signal-lens-copy] button, [data-signal-lens-copy] a')
      .evaluateAll((controls) => controls.map((control) => control.getBoundingClientRect().y));

    expect(mobileInstrument.x).toBeCloseTo(122, 0);
    expect(mobileInstrument.y).toBeCloseTo(68, 0);
    expect(Math.abs(mobileSlit.x + mobileSlit.width / 2 - 278)).toBeLessThan(3);
    expect(Math.abs(mobileSlit.y - 226)).toBeLessThan(3);
    expect(mobileCopy.x).toBeCloseTo(20, 0);
    expect(mobileCopy.y).toBeCloseTo(346, 0);
    expect(mobileActions).toEqual([expect.closeTo(664, 0), expect.closeTo(720, 0)]);
  });

  test('uses static material hierarchy to make the calibrated lens read as layered optical hardware', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');

    const plates = page.locator('[data-optical-plate]');
    const material = await page.locator('[data-signal-lens-instrument]').evaluate((instrument) => {
      const style = (selector: string) => {
        const element = instrument.querySelector(selector);

        if (!element) {
          throw new Error(`Missing ${selector}`);
        }

        return getComputedStyle(element);
      };

      return {
        yokeStroke: style('[data-instrument-part="asymmetric-yoke"] path').strokeWidth,
        slitStroke: style('[data-slit-part="recessed-chamber"] rect').strokeWidth,
        plateStroke: style('[data-plate-surface]').strokeWidth,
        outputStroke: style('[data-coordinate-path]').strokeWidth,
        hasDiagnosticReadouts: Boolean(
          instrument.querySelector('[data-instrument-part="near-ticks"]'),
        ),
        plateSurfaces: Array.from(
          instrument.querySelectorAll('[data-plate-surface]'),
          (surface) => {
            const computed = getComputedStyle(surface);

            return {
              fill: computed.fill,
              fillAlpha: computed.getPropertyValue('--plate-surface-alpha'),
              stroke: computed.stroke,
              strokeWidth: computed.strokeWidth,
            };
          },
        ),
        plateShadows: Array.from(
          instrument.querySelectorAll('[data-plate-contact-shadow]'),
          (shadow) => {
            const computed = getComputedStyle(shadow);

            return {
              fill: computed.fill,
              opacity: computed.opacity,
              stroke: computed.stroke,
              strokeWidth: computed.strokeWidth,
              transform: shadow.getAttribute('transform'),
            };
          },
        ),
        focalFilters: {
          rear: Array.from(
            instrument.querySelectorAll(
              '[data-optical-plate][data-focal-plane="rear"] [data-plate-surface]',
            ),
            (plate) => getComputedStyle(plate).filter,
          ),
          front: Array.from(
            instrument.querySelectorAll(
              '[data-optical-plate][data-focal-plane="front"] [data-plate-surface]',
            ),
            (plate) => getComputedStyle(plate).filter,
          ),
        },
        slit: (() => {
          const frame = instrument.querySelector<SVGPathElement>('[data-slit-part="metal-frame"]');
          const chamber = instrument.querySelector<SVGRectElement>(
            '[data-slit-part="recessed-chamber"] rect',
          );
          const depthEdge = instrument.querySelector<SVGPathElement>(
            '[data-slit-part="depth-edge"]',
          );

          if (!frame || !chamber || !depthEdge) {
            throw new Error('Missing a rendered slit layer.');
          }

          const box = (element: SVGGraphicsElement) => {
            const { x, y, width, height } = element.getBBox();

            return { x, y, width, height };
          };

          return {
            frame: {
              fill: getComputedStyle(frame).fill,
              stroke: getComputedStyle(frame).stroke,
              strokeWidth: getComputedStyle(frame).strokeWidth,
              box: box(frame),
            },
            chamber: {
              fill: getComputedStyle(chamber).fill,
              stroke: getComputedStyle(chamber).stroke,
              strokeWidth: getComputedStyle(chamber).strokeWidth,
              box: box(chamber),
            },
            depthEdge: {
              stroke: getComputedStyle(depthEdge).stroke,
              strokeWidth: getComputedStyle(depthEdge).strokeWidth,
              box: box(depthEdge),
            },
          };
        })(),
        attenuation: (() => {
          const grid = instrument.querySelector('[data-instrument-part="reference-grid"]');
          const overlay = instrument.querySelector<SVGPathElement>(
            '[data-instrument-part="lens-grid-attenuation"]',
          );

          if (!grid || !overlay) {
            throw new Error('Missing the local grid attenuation layer.');
          }

          return {
            fill: getComputedStyle(overlay).fill,
            opacity: getComputedStyle(overlay).opacity,
            paintsAfterGrid: Boolean(
              grid.compareDocumentPosition(overlay) & Node.DOCUMENT_POSITION_FOLLOWING,
            ),
            coversLensGridIntersection: overlay.isPointInFill(new DOMPoint(320, 241)),
          };
        })(),
      };
    });

    await expect(plates).toHaveCount(4);
    await expect(page.locator('[data-plate-surface]')).toHaveCount(4);
    await expect(page.locator('[data-plate-contact-shadow]')).toHaveCount(4);
    await expect(page.locator('[data-slit-part="metal-frame"]')).toHaveCount(1);
    await expect(page.locator('[data-slit-part="recessed-chamber"]')).toHaveCount(1);
    await expect(page.locator('[data-slit-part="depth-edge"]')).toHaveCount(1);
    expect(
      await plates.evaluateAll((plateElements) =>
        plateElements.every((plate) => {
          const children = Array.from(plate.children);

          return (
            children.findIndex((child) => child.hasAttribute('data-plate-contact-shadow')) <
            children.findIndex((child) => child.hasAttribute('data-plate-surface'))
          );
        }),
      ),
    ).toBe(true);
    expect(Number.parseFloat(material.yokeStroke)).toBeGreaterThan(
      Number.parseFloat(material.slitStroke),
    );
    expect(Number.parseFloat(material.slitStroke)).toBeGreaterThan(
      Number.parseFloat(material.plateStroke),
    );
    expect(Number.parseFloat(material.plateStroke)).toBeGreaterThanOrEqual(
      Number.parseFloat(material.outputStroke),
    );
    expect(material.hasDiagnosticReadouts).toBe(false);
    for (const surface of material.plateSurfaces) {
      expect(surface.fill).not.toBe('none');
      expect(Number.parseFloat(surface.fillAlpha)).toBeGreaterThan(0);
      expect(Number.parseFloat(surface.fillAlpha)).toBeLessThanOrEqual(0.2);
      expect(surface.stroke).not.toBe('none');
    }
    for (const shadow of material.plateShadows) {
      expect(shadow.fill).not.toBe('none');
      expect(Number.parseFloat(shadow.opacity)).toBeGreaterThan(0);
      expect(shadow.stroke).not.toBe('none');
      expect(Number.parseFloat(shadow.strokeWidth)).toBeLessThan(
        Number.parseFloat(material.plateStroke),
      );
      expect(shadow.transform).toBe('translate(2 3)');
    }
    expect(material.focalFilters.rear).toEqual(['blur(3px)', 'blur(3px)']);
    expect(material.focalFilters.front).toEqual(['none', 'none']);
    expect(material.slit.frame.fill).not.toBe('none');
    expect(material.slit.frame.stroke).not.toBe('none');
    expect(Number.parseFloat(material.slit.frame.strokeWidth)).toBeCloseTo(
      Number.parseFloat(material.slitStroke),
    );
    expect(material.slit.chamber.fill).not.toBe('none');
    expect(material.slit.chamber.stroke).not.toBe('none');
    expect(material.slit.depthEdge.stroke).not.toBe('none');
    expect(material.slit.frame.box.width).toBeGreaterThan(material.slit.chamber.box.width);
    expect(material.slit.frame.box.height).toBeGreaterThan(material.slit.chamber.box.height);
    expect(material.slit.depthEdge.box.y).toBeGreaterThanOrEqual(
      material.slit.chamber.box.y + material.slit.chamber.box.height,
    );
    expect(material.attenuation.fill).not.toBe('none');
    expect(Number.parseFloat(material.attenuation.opacity)).toBeGreaterThanOrEqual(0.5);
    expect(material.attenuation.paintsAfterGrid).toBe(true);
    expect(material.attenuation.coversLensGridIntersection).toBe(true);
  });

  test('keeps the mobile instrument caption accessible without crossing the hero copy', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const instrument = page.locator('[data-signal-lens-instrument]');
    const caption = page.locator('#signal-lens-instrument-caption');
    const eyebrow = page.locator('[data-signal-lens-copy] > p').first();
    const headline = page.getByRole('heading', {
      name: 'Observe where intelligence meets everyday life.',
    });
    const primaryAction = page.getByRole('link', { name: 'Enter the Observatory' });
    const secondaryAction = page.getByRole('link', { name: 'Read the Method' });

    await expect(instrument).toHaveAttribute('aria-labelledby', 'signal-lens-instrument-caption');
    await expect(caption).toHaveText('Signal Lens / calibrated optical assembly');
    expect(boxesOverlap(await caption.boundingBox(), await eyebrow.boundingBox())).toBe(false);
    expect(boxesOverlap(await caption.boundingBox(), await headline.boundingBox())).toBe(false);

    const instrumentBox = requiredBox(await instrument.locator('svg').boundingBox());
    const copyBox = requiredBox(await page.locator('[data-signal-lens-copy]').boundingBox());
    const [primaryBox, secondaryBox] = await Promise.all([
      primaryAction.boundingBox(),
      secondaryAction.boundingBox(),
    ]);

    expect(instrumentBox.x).toBeCloseTo(122, 0);
    expect(instrumentBox.y).toBeCloseTo(68, 0);
    expect(instrumentBox.width).toBeCloseTo(260, 0);
    expect(instrumentBox.height).toBeCloseTo(314, 0);
    expect(copyBox.x).toBeCloseTo(20, 0);
    expect(copyBox.y).toBeCloseTo(346, 0);
    expect(requiredBox(primaryBox).y).toBeCloseTo(664, 0);
    expect(requiredBox(secondaryBox).y).toBeCloseTo(720, 0);
  });

  test('keeps reduced-motion instrument state static when the pointer moves', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');

    const hero = page.locator('[data-signal-lens-hero]');
    const plate = page.locator('[data-optical-plate]').first();

    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'complete');
    const staticState = await Promise.all([
      hero.evaluate((element) => ({
        plateX: element.style.getPropertyValue('--signal-lens-plate-x'),
        plateY: element.style.getPropertyValue('--signal-lens-plate-y'),
        tickX: element.style.getPropertyValue('--signal-lens-tick-x'),
      })),
      plate.evaluate((element) => ({
        opacity: getComputedStyle(element).opacity,
        transitionDuration: getComputedStyle(element).transitionDuration,
      })),
    ]);

    await hero.hover({ position: { x: 1400, y: 800 } });
    await page.waitForTimeout(100);

    await expect(page.locator('[data-instrument-part="signal-scan"]')).toHaveCount(0);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'complete');
    expect(
      await hero.evaluate((element) => ({
        plateX: element.style.getPropertyValue('--signal-lens-plate-x'),
        plateY: element.style.getPropertyValue('--signal-lens-plate-y'),
        tickX: element.style.getPropertyValue('--signal-lens-tick-x'),
      })),
    ).toEqual(staticState[0]);
    expect(
      await plate.evaluate((element) => ({
        opacity: getComputedStyle(element).opacity,
        transitionDuration: getComputedStyle(element).transitionDuration,
      })),
    ).toEqual({ ...staticState[1], transitionDuration: '0s' });
  });

  test('uses a static final state with visible, keyboard-reachable controls when motion is reduced', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/visual-lab/signal-lens');

    const hero = page.locator('[data-signal-lens-hero]');
    const wordmark = page.locator('[data-signal-lens-wordmark]');
    const english = page.getByRole('button', { name: 'EN', exact: true });
    const chinese = page.locator('[data-signal-lens-language-preview] button').nth(1);
    const primaryAction = page.getByRole('link', { name: 'Enter the Observatory' });
    const secondaryAction = page.getByRole('link', { name: 'Read the Method' });

    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'complete');
    await expect(primaryAction).toBeVisible();
    await expect(secondaryAction).toBeVisible();
    await expect(page.locator('[data-instrument-part="signal-scan"]')).toHaveCount(0);
    expect(await hero.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');

    for (const control of [wordmark, english, chinese, primaryAction, secondaryAction]) {
      await page.keyboard.press('Tab');
      await expect(control).toBeFocused();
      expect(await control.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe(
        'none',
      );
    }
  });

  test('resolves discovery by six seconds, then holds a quiet calibrated observation state', async ({
    page,
  }) => {
    await page.clock.install({ time: new Date('2026-07-25T00:00:00Z') });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1_000);
    await page.reload();

    const hero = page.locator('[data-signal-lens-hero]');
    const primaryAction = page.getByRole('link', { name: 'Enter the Observatory' });

    await expect(
      page.getByRole('heading', { name: 'Observe where intelligence meets everyday life.' }),
    ).toBeVisible();
    await expect(primaryAction).toBeVisible();
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('capture');
    const captureTime = await page.evaluate(() => Date.now());

    await page.evaluate(() => window.scrollTo(0, 1));
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    expect(await page.evaluate(() => Date.now())).toBe(captureTime);

    await page.clock.fastForward(1_000);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('filament');

    await page.clock.fastForward(1_000);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('refract');

    await page.clock.fastForward(1_000);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('copy');

    await page.clock.fastForward(1_000);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('method');
    const processPathOpacity = Number.parseFloat(
      await page
        .locator('[data-coordinate-path]')
        .first()
        .evaluate((element) => getComputedStyle(element).opacity),
    );

    await page.clock.fastForward(1_000);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('scan');
    expect(await page.locator('[data-instrument-part="signal-scan"]').count()).toBe(1);
    const scanPathStyle = await page
      .locator('[data-instrument-part="signal-scan"] path')
      .evaluate((element) => ({
        dasharray: getComputedStyle(element).strokeDasharray,
        stroke: getComputedStyle(element).stroke,
      }));

    expect(scanPathStyle.stroke).toBe('rgb(247, 216, 106)');
    expect(scanPathStyle.dasharray).not.toBe('none');

    await page.clock.fastForward(800);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('coordinates');
    await expect(page.locator('[data-instrument-part="coordinate-labels"]')).toBeVisible();
    const coordinateLabels = page.locator('[data-coordinate-reading]');
    const lensAndPlateLabelBoxes = await Promise.all([
      page.locator('[data-instrument-part="asymmetric-yoke"]').boundingBox(),
      ...Array.from(
        { length: await page.locator('[data-optical-plate] text').count() },
        (_, index) => page.locator('[data-optical-plate] text').nth(index).boundingBox(),
      ),
    ]);

    for (let index = 0; index < (await coordinateLabels.count()); index += 1) {
      const labelBox = await coordinateLabels.nth(index).boundingBox();

      for (const obstacleBox of lensAndPlateLabelBoxes) {
        expect(boxesOverlap(labelBox, obstacleBox)).toBe(false);
      }
    }

    await page.clock.fastForward(200);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('calibration');
    expect(await page.getByText('PUBLIC OBSERVATIONS 路 0', { exact: true }).isVisible()).toBe(
      true,
    );
    expect(await page.locator('[data-instrument-part="signal-scan"]').count()).toBe(0);
    expect(
      await page
        .locator('[data-coordinate-path]')
        .first()
        .evaluate((element) => ({
          dasharray: getComputedStyle(element).strokeDasharray,
          opacity: Number.parseFloat(getComputedStyle(element).opacity),
          stroke: getComputedStyle(element).stroke,
        })),
    ).toEqual({
      dasharray: 'none',
      opacity: processPathOpacity * 0.75,
      stroke: 'rgb(125, 145, 156)',
    });

    await primaryAction.focus();
    expect(await hero.getAttribute('data-signal-lens-primary-proximity')).toBe('true');
    expect(
      await page
        .locator('[data-instrument-part="rectangular-slit"]')
        .evaluate((element) => getComputedStyle(element).filter),
    ).toBe('brightness(1.12) contrast(1.12)');

    const settledInformation = await page
      .locator('[data-signal-lens-instrument]')
      .evaluate((instrument) => ({
        coordinateLabels: instrument.querySelectorAll('[data-coordinate-reading]').length,
        coordinatePaths: instrument.querySelectorAll('[data-coordinate-path]').length,
        telemetry: instrument.querySelector('[data-instrument-part="public-telemetry"]')
          ?.textContent,
      }));

    await page.clock.fastForward(5_999);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('calibration');
    expect(
      await page.locator('[data-signal-lens-instrument]').evaluate((instrument) => ({
        coordinateLabels: instrument.querySelectorAll('[data-coordinate-reading]').length,
        coordinatePaths: instrument.querySelectorAll('[data-coordinate-path]').length,
        telemetry: instrument.querySelector('[data-instrument-part="public-telemetry"]')
          ?.textContent,
      })),
    ).toEqual(settledInformation);

    await page.clock.fastForward(1);
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('complete');
    expect(await page.locator('[data-instrument-part="signal-scan"]').count()).toBe(0);
  });

  test('recovers the current phase when a visible document event follows a suspended clock', async ({
    page,
  }) => {
    await page.clock.install({ time: new Date('2026-07-25T00:00:00Z') });
    await page.goto('/visual-lab/signal-lens');

    const hero = page.locator('[data-signal-lens-hero]');
    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('capture');

    await page.clock.setFixedTime(new Date('2026-07-25T00:00:13Z'));
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

    expect(await hero.getAttribute('data-signal-lens-entrance')).toBe('complete');
  });

  test('preserves the immediate native scroll remainder at medium and mobile viewports', async ({
    page,
  }) => {
    for (const viewport of [
      { width: 1024, height: 768 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/visual-lab/signal-lens');

      await page.evaluate(() => window.scrollTo(0, 1));
      expect(await page.evaluate(() => window.scrollY)).toBe(1);
    }
  });

  test('activates each hero action as a native anchor to the continuous research coordinates', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');

    const primaryAction = page.getByRole('link', { name: 'Enter the Observatory' });
    const readMethod = page.getByRole('link', { name: 'Read the Method' });
    const hero = page.locator('[data-signal-lens-hero]');
    const method = page.locator('#signal-lens-method');

    await expect(primaryAction).toHaveAttribute('href', '#signal-lens-method');
    await expect(readMethod).toHaveAttribute('href', '#signal-lens-method');
    await expect(page.locator('[data-signal-lens-hero-transition]')).toHaveCount(1);
    expect(await hero.evaluate((element) => getComputedStyle(element).position)).not.toBe('sticky');

    const heroInitialBox = requiredBox(await hero.boundingBox());
    await page.evaluate(() => window.scrollTo(0, 160));
    const heroAfterNativeScroll = requiredBox(await hero.boundingBox());

    expect(heroAfterNativeScroll.y).toBeLessThan(heroInitialBox.y);

    await primaryAction.click();

    await expect(page).toHaveURL(/#signal-lens-method$/);
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await expect(method).toBeInViewport();
    await expect(
      page.locator(
        '[data-signal-lens-coordinate-layout="desktop"] [data-signal-lens-transition-slit]',
      ),
    ).toBeVisible();
    await expect(
      page.locator(
        '[data-signal-lens-coordinate-transition][data-signal-lens-coordinate-layout="desktop"]',
      ),
    ).toBeVisible();
    await expect(
      page.locator(
        '[data-signal-lens-coordinate-layout="desktop"] [data-signal-lens-coordinate-axis]',
      ),
    ).toHaveCount(1);

    await page.evaluate(() => window.scrollTo(0, 0));
    await readMethod.click();
    await expect(page).toHaveURL(/#signal-lens-method$/);
  });

  test('continues the four lens outputs through a measured optical handoff band', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');

    const handoff = page.locator('[data-signal-lens-optical-handoff]');
    const slitEdge = handoff.locator(
      '[data-signal-lens-coordinate-layout="desktop"] [data-signal-lens-transition-slit-edge]',
    );
    const handoffBox = requiredBox(await handoff.boundingBox());
    const slitEdgeBox = requiredBox(await slitEdge.boundingBox());

    expect(
      handoffBox.height,
      `Measured optical transition band: ${handoffBox.height}px`,
    ).toBeGreaterThanOrEqual(120);
    expect(
      handoffBox.height,
      `Measured optical transition band: ${handoffBox.height}px`,
    ).toBeLessThanOrEqual(160);
    expect(slitEdgeBox.y).toBeGreaterThanOrEqual(handoffBox.y);
    expect(slitEdgeBox.y + slitEdgeBox.height).toBeLessThanOrEqual(
      handoffBox.y + handoffBox.height,
    );

    await expect(
      handoff.locator(
        '[data-signal-lens-coordinate-layout="desktop"] [data-signal-lens-handoff-path]',
      ),
    ).toHaveCount(4);
  });

  test('joins every rendered lens output directly into its visible handoff at each composition', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const viewport of [
      { width: 1440, height: 900, layout: 'desktop' },
      { width: 1024, height: 768, layout: 'medium' },
      { width: 390, height: 844, layout: 'mobile' },
    ] as const) {
      await page.setViewportSize(viewport);
      await page.goto('/visual-lab/signal-lens');

      for (const coordinateId of ['presence', 'perception', 'expression', 'agency']) {
        const output = await svgPathEndpoints(
          page.locator(`[data-coordinate-path][data-signal-lens-coordinate-id="${coordinateId}"]`),
        );
        const handoff = await svgPathEndpoints(
          page.locator(
            `[data-signal-lens-coordinate-layout="${viewport.layout}"] [data-signal-lens-handoff-path][data-signal-lens-coordinate-id="${coordinateId}"]`,
          ),
        );

        expect(
          pointDistance(output.end, handoff.start),
          `${viewport.layout} ${coordinateId} output-to-handoff distance`,
        ).toBeLessThanOrEqual(3);
      }
    }
  });

  test('keeps stable and reduced continuity material solid and free of focus yellow', async ({
    page,
  }) => {
    for (const reducedMotion of [false, true]) {
      if (reducedMotion) {
        await page.emulateMedia({ reducedMotion: 'reduce' });
      } else {
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await page.clock.install({ time: new Date('2026-07-25T00:00:00Z') });
      }

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto('/visual-lab/signal-lens');
      if (!reducedMotion) {
        await page.clock.fastForward(12_000);
      }

      const continuityStyles = await page
        .locator(
          '[data-signal-lens-coordinate-layout="desktop"] [data-signal-lens-handoff-path], [data-signal-lens-coordinate-layout="desktop"] [data-signal-lens-transition-path]',
        )
        .evaluateAll((paths) =>
          paths.map((path) => {
            const style = getComputedStyle(path);

            return { dasharray: style.strokeDasharray, stroke: style.stroke };
          }),
        );

      expect(continuityStyles).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ dasharray: 'none', stroke: 'rgb(125, 145, 156)' }),
        ]),
      );
      expect(continuityStyles.every(({ dasharray }) => dasharray === 'none')).toBe(true);
      expect(continuityStyles.every(({ stroke }) => stroke !== 'rgb(247, 216, 106)')).toBe(true);
    }
  });

  test('keeps the hero paint joined to the method transition after a native first scroll', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');
    await page.evaluate(() => window.scrollTo(0, 640));

    const hero = requiredBox(await page.locator('[data-signal-lens-hero]').boundingBox());
    const transition = requiredBox(
      await page.locator('[data-signal-lens-coordinate-transition]').first().boundingBox(),
    );

    expect(hero.height).toBeGreaterThanOrEqual(900);
    expect(Math.abs(hero.y + hero.height - transition.y)).toBeLessThanOrEqual(1);
  });

  test('converges the shared lens outputs into one mobile observation axis before connecting coordinates', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const transition = page.locator(
      '[data-signal-lens-coordinate-transition][data-signal-lens-coordinate-layout="mobile"]',
    );

    await expect(transition.locator('[data-signal-lens-mobile-observation-axis]')).toBeVisible();
    await expect(transition.locator('[data-signal-lens-mobile-coordinate-connection]')).toHaveCount(
      4,
    );
    await expect(transition).toHaveAttribute('data-signal-lens-layout', 'columns mobile-axis');
  });

  test('joins desktop and medium handoff endpoints to the method axes and column origins', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 1024, height: 768 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/visual-lab/signal-lens');

      const layout = viewport.width === 1440 ? 'desktop' : 'medium';

      const axis = await svgPathEndpoints(
        page.locator(
          `[data-signal-lens-coordinate-layout="${layout}"] [data-signal-lens-coordinate-axis]`,
        ),
      );

      for (const coordinateId of ['presence', 'perception', 'expression', 'agency']) {
        const handoff = await svgPathEndpoints(
          page.locator(
            `[data-signal-lens-coordinate-layout="${layout}"] [data-signal-lens-handoff-path][data-signal-lens-coordinate-id="${coordinateId}"]`,
          ),
        );
        const method = await svgPathEndpoints(
          page.locator(
            `[data-signal-lens-coordinate-layout="${layout}"] [data-signal-lens-transition-path][data-signal-lens-coordinate-id="${coordinateId}"]`,
          ),
        );
        const column = requiredBox(
          await page
            .locator(`[data-signal-lens-research-coordinate-id="${coordinateId}"]`)
            .boundingBox(),
        );

        expect(pointDistance(handoff.end, method.start)).toBeLessThanOrEqual(3);
        expect(Math.abs(method.end.y - axis.start.y)).toBeLessThanOrEqual(3);
        expect(Math.abs(method.end.x - column.x)).toBeLessThanOrEqual(3);
      }
    }
  });

  test('keeps visible mobile path identities joined through the observation axis to each row', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const axis = await svgPathEndpoints(
      page.locator(
        '[data-signal-lens-coordinate-layout="mobile"] [data-signal-lens-mobile-observation-axis]',
      ),
    );
    let previousRowY = -Infinity;

    for (const coordinateId of ['presence', 'perception', 'expression', 'agency']) {
      const handoffPath = page.locator(
        `[data-signal-lens-coordinate-layout="mobile"] [data-signal-lens-handoff-path][data-signal-lens-coordinate-id="${coordinateId}"]`,
      );
      const handoff = await svgPathEndpoints(handoffPath);
      const convergence = await svgPathEndpoints(
        page.locator(
          `[data-signal-lens-coordinate-layout="mobile"] [data-signal-lens-mobile-convergence-path][data-signal-lens-coordinate-id="${coordinateId}"]`,
        ),
      );
      const connection = await svgPathEndpoints(
        page.locator(
          `[data-signal-lens-coordinate-layout="mobile"] [data-signal-lens-mobile-coordinate-connection][data-signal-lens-coordinate-id="${coordinateId}"]`,
        ),
      );
      const row = requiredBox(
        await page
          .locator(`[data-signal-lens-research-coordinate-id="${coordinateId}"]`)
          .boundingBox(),
      );

      expect(await handoffPath.evaluate((path) => getComputedStyle(path).opacity)).not.toBe('0');
      expect(pointDistance(handoff.end, convergence.start)).toBeLessThanOrEqual(3);
      expect(pointDistance(convergence.end, axis.start)).toBeLessThanOrEqual(3);
      expect(Math.abs(connection.start.x - axis.end.x)).toBeLessThanOrEqual(3);
      expect(Math.abs(connection.end.x - row.x)).toBeLessThanOrEqual(3);
      expect(connection.end.y).toBeGreaterThan(previousRowY);
      previousRowY = connection.end.y;
    }
  });

  test('is directly accessible but absent from public navigation', async ({ page }) => {
    const response = await page.goto('/visual-lab/signal-lens');

    expect(response?.ok()).toBe(true);
    await expect(
      page.locator('main[data-route-shell="internal-signal-lens-visual-lab"]'),
    ).toBeAttached();
    await expect(page.locator('[data-feature-mount="signal-lens-visual-lab"]')).toBeAttached();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex.*nofollow/,
    );

    for (const publicRoute of ['/en', '/zh', '/en/index']) {
      const publicResponse = await page.goto(publicRoute);

      expect(publicResponse?.ok()).toBe(true);
      await expect(page.locator('a[href="/visual-lab/signal-lens"]')).toHaveCount(0);
    }
  });

  test('keeps a keyboard-operable local language preview and header controls', async ({ page }) => {
    await page.goto('/visual-lab/signal-lens');

    const wordmark = page.locator('[data-signal-lens-wordmark]');
    const english = page.getByRole('button', { name: 'EN', exact: true });
    const chinese = page.getByRole('button', { name: '中文', exact: true });
    const copy = page.locator('[data-signal-lens-copy]');

    await page.keyboard.press('Tab');
    await expect(wordmark).toBeFocused();
    await expect(english).toHaveAttribute('aria-pressed', 'true');
    await expect(chinese).toHaveAttribute('aria-pressed', 'false');

    await chinese.click();

    await expect(copy).toHaveAttribute('lang', 'zh-CN');
    await expect(chinese).toHaveAttribute('aria-pressed', 'true');
    await expect(english).toHaveAttribute('aria-pressed', 'false');
    await expect(
      page.getByRole('heading', { name: '观察智能与日常生活相遇的地方。' }),
    ).toBeVisible();

    await english.click();

    await expect(copy).toHaveAttribute('lang', 'en');
    await expect(english).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByRole('heading', { name: 'Observe where intelligence meets everyday life.' }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveCount(0);
  });

  test('keeps mobile header controls in reading order and switches preview from the keyboard', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const wordmark = page.locator('[data-signal-lens-wordmark]');
    const english = page.getByRole('button', { name: 'EN', exact: true });
    const chinese = page.getByRole('button', { name: '中文', exact: true });
    const primaryAction = page.getByRole('link', { name: 'Enter the Observatory' });
    const copy = page.locator('[data-signal-lens-copy]');

    await page.keyboard.press('Tab');
    await expect(wordmark).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(english).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(chinese).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(primaryAction).toBeFocused();

    await page.keyboard.press('Shift+Tab');
    await expect(chinese).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(copy).toHaveAttribute('lang', 'zh-CN');
    await expect(chinese).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByRole('heading', { name: '观察智能与日常生活相遇的地方。' }),
    ).toBeVisible();

    await page.keyboard.press('Shift+Tab');
    await expect(english).toBeFocused();
    await page.keyboard.press('Space');
    await expect(copy).toHaveAttribute('lang', 'en');
    await expect(english).toHaveAttribute('aria-pressed', 'true');
    await expect(chinese).toHaveAttribute('aria-pressed', 'false');
    await expect(
      page.getByRole('heading', { name: 'Observe where intelligence meets everyday life.' }),
    ).toBeVisible();
  });

  test('renders a readable compact mobile wordmark beside the language controls', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const wordmark = page.locator('[data-signal-lens-wordmark]');
    const compactWordmark = page.locator('[data-signal-lens-wordmark-compact]');
    const languageControls = page.locator('[data-signal-lens-language-preview]');
    const [wordmarkBox, compactBox, languageBox] = await Promise.all([
      wordmark.boundingBox(),
      compactWordmark.boundingBox(),
      languageControls.boundingBox(),
    ]);

    await expect(wordmark).toHaveAccessibleName('THE LIVING OBSERVATORY');
    await expect(compactWordmark).toHaveText('LIVING');
    await expect(compactWordmark).toBeVisible();
    expect(requiredBox(compactBox).width).toBeGreaterThan(40);
    expect(requiredBox(wordmarkBox).x + requiredBox(wordmarkBox).width).toBeLessThanOrEqual(
      requiredBox(languageBox).x,
    );
  });

  test('renders the calibrated instrument at the approved desktop, medium, and mobile anchors', async ({
    page,
  }) => {
    const instrument = page.locator('[data-signal-lens-instrument] svg');
    const slit = page.locator('[data-instrument-part="rectangular-slit"] rect');

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');

    const desktopInstrument = requiredBox(await instrument.boundingBox());
    const desktopSlit = requiredBox(await slit.boundingBox());

    expect(desktopInstrument.x).toBeCloseTo(732, 0);
    expect(desktopInstrument.y).toBeCloseTo(96, 0);
    expect(desktopInstrument.width).toBeCloseTo(500, 0);
    expect(desktopInstrument.height).toBeCloseTo(694, 0);
    expect(desktopInstrument.x + desktopInstrument.width / 2).toBeCloseTo(982, 0);
    expect(Math.abs(desktopSlit.x + desktopSlit.width / 2 - 1015)).toBeLessThan(3);
    expect(Math.abs(desktopSlit.y - 405)).toBeLessThan(3);

    await page.setViewportSize({ width: 1024, height: 768 });

    const mediumInstrument = requiredBox(await instrument.boundingBox());
    const mediumYoke = requiredBox(
      await page.locator('[data-instrument-part="asymmetric-yoke"]').boundingBox(),
    );

    expect(mediumInstrument.x + mediumInstrument.width / 2).toBeCloseTo(704, 0);
    expect(mediumInstrument.y + mediumInstrument.height / 2).toBeCloseTo(346, 0);
    expect(mediumYoke.x).toBeGreaterThanOrEqual(470);

    await page.setViewportSize({ width: 390, height: 844 });

    const mobileInstrument = requiredBox(await instrument.boundingBox());
    const mobileSlit = requiredBox(await slit.boundingBox());
    const mobileCopy = requiredBox(await page.locator('[data-signal-lens-copy]').boundingBox());
    const mobileActions = await page
      .locator('[data-signal-lens-copy] button, [data-signal-lens-copy] a')
      .evaluateAll((controls) => controls.map((control) => control.getBoundingClientRect().y));

    expect(mobileInstrument.x).toBeCloseTo(122, 0);
    expect(mobileInstrument.y).toBeCloseTo(68, 0);
    expect(mobileInstrument.width).toBeCloseTo(260, 0);
    expect(mobileInstrument.height).toBeCloseTo(314, 0);
    expect(Math.abs(mobileSlit.x + mobileSlit.width / 2 - 278)).toBeLessThan(3);
    expect(Math.abs(mobileSlit.y - 226)).toBeLessThan(3);
    expect(mobileCopy.x).toBeCloseTo(20, 0);
    expect(mobileCopy.y).toBeCloseTo(346, 0);
    expect(mobileActions).toEqual([expect.closeTo(664, 0), expect.closeTo(720, 0)]);
  });

  test('simplifies mobile telemetry while preserving the Lens-first panel and plate distinction', async ({
    page,
  }) => {
    for (const reducedMotion of [false, true]) {
      await page.emulateMedia({ reducedMotion: reducedMotion ? 'reduce' : 'no-preference' });
      await page.setViewportSize({ width: 390, height: 844 });
      if (!reducedMotion) {
        await page.clock.install({ time: new Date('2026-07-25T00:00:00Z') });
      }
      await page.goto('/visual-lab/signal-lens');
      if (!reducedMotion) {
        await page.clock.fastForward(6_000);
      }

      const instrument = page.locator('[data-signal-lens-instrument]');
      const metrics = await instrument.evaluate((element) => {
        const computed = (selector: string) => {
          const target = element.querySelector<SVGElement | HTMLElement>(selector);

          if (!target) {
            throw new Error(`Missing ${selector}`);
          }

          return getComputedStyle(target);
        };
        const box = (selector: string) => {
          const target = element.querySelector<SVGGraphicsElement>(selector);

          if (!target) {
            throw new Error(`Missing ${selector}`);
          }

          const { width, height } = target.getBoundingClientRect();

          return { width, height };
        };

        return {
          labels: Array.from(
            element.querySelectorAll(
              '[data-optical-plate] text, [data-instrument-part="asymmetric-yoke"] text, [data-instrument-part="rectangular-slit"] text',
            ),
            (label) => getComputedStyle(label).display,
          ),
          readouts: (() => {
            const target = element.querySelector<SVGElement>('[data-instrument-part="near-ticks"]');

            return target ? getComputedStyle(target).display : null;
          })(),
          slitCalibration: computed('[class*="slitCalibration"]').display,
          coordinateReadings: (() => {
            const style = computed('[data-instrument-part="coordinate-labels"]');

            return {
              clipPath: style.clipPath,
              height: style.height,
              overflow: style.overflow,
              width: style.width,
            };
          })(),
          publicTelemetry: (() => {
            const style = computed('[data-instrument-part="public-telemetry"]');

            return {
              clipPath: style.clipPath,
              height: style.height,
              overflow: style.overflow,
              width: style.width,
            };
          })(),
          strokes: {
            slit: Number.parseFloat(
              computed('[data-slit-part="recessed-chamber"] rect').strokeWidth,
            ),
            yoke: Number.parseFloat(
              computed('[data-instrument-part="asymmetric-yoke"] path').strokeWidth,
            ),
          },
          instrument: box('svg'),
          slit: box('[data-slit-part="recessed-chamber"] rect'),
          plates: Array.from(element.querySelectorAll('[data-plate-surface]'), (plate) => {
            const style = getComputedStyle(plate);

            return { display: style.display, fill: style.fill, stroke: style.stroke };
          }),
        };
      });

      expect(metrics.labels).toEqual(expect.arrayContaining(['none']));
      expect(metrics.labels.every((display) => display === 'none')).toBe(true);
      expect(metrics.readouts).toBe(reducedMotion ? null : 'none');
      expect(metrics.slitCalibration).toBe('none');
      expect(metrics.coordinateReadings).toEqual({
        clipPath: expect.stringContaining('inset'),
        height: '1px',
        overflow: 'hidden',
        width: '1px',
      });
      expect(metrics.publicTelemetry).toEqual({
        clipPath: expect.stringContaining('inset'),
        height: '1px',
        overflow: 'hidden',
        width: '1px',
      });
      expect(metrics.strokes.yoke).toBeCloseTo(6.25, 2);
      expect(metrics.strokes.slit).toBeCloseTo(4.375, 3);
      expect(metrics.slit.width / metrics.instrument.width).toBeGreaterThanOrEqual(0.13);
      expect(metrics.slit.width / metrics.instrument.width).toBeLessThanOrEqual(0.137);
      expect(metrics.slit.height / metrics.instrument.height).toBeGreaterThanOrEqual(0.056);
      expect(metrics.slit.height / metrics.instrument.height).toBeLessThanOrEqual(0.06);
      expect(metrics.plates).toHaveLength(4);
      expect(metrics.plates.every((plate) => plate.display !== 'none')).toBe(true);
      expect(new Set(metrics.plates.map((plate) => plate.fill)).size).toBe(4);
      expect(new Set(metrics.plates.map((plate) => plate.stroke)).size).toBe(4);
      await expect(instrument).toHaveAttribute(
        'aria-describedby',
        'signal-lens-coordinate-readings',
      );

      const copy = requiredBox(await page.locator('[data-signal-lens-copy]').boundingBox());
      const actions = await page
        .locator('[data-signal-lens-copy] button, [data-signal-lens-copy] a')
        .evaluateAll((controls) => controls.map((control) => control.getBoundingClientRect().y));

      expect(metrics.instrument).toEqual({
        width: expect.closeTo(260, 0),
        height: expect.closeTo(314, 0),
      });
      expect(copy.x).toBeCloseTo(20, 0);
      expect(copy.y).toBeCloseTo(346, 0);
      expect(actions).toEqual([expect.closeTo(664, 0), expect.closeTo(720, 0)]);
      expect(
        await page.evaluate(
          () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
        ),
      ).toBeLessThanOrEqual(390);
    }

    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/visual-lab/signal-lens');
    expect(
      await page.evaluate(
        () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
      ),
    ).toBeLessThanOrEqual(320);
  });

  test('keeps a 56 px optical corridor beside the three-line medium headline', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/visual-lab/signal-lens');

    const headline = page.getByRole('heading', {
      name: 'Observe where intelligence meets everyday life.',
    });
    const subtitle = page.locator('[data-signal-lens-copy] > p').nth(1);
    const actions = page.locator('[data-signal-lens-copy] [aria-label]');
    const yoke = page.locator('[data-instrument-part="asymmetric-yoke"]');
    const [headlineBox, subtitleBox, actionsBox, yokeBox, headlineMetrics] = await Promise.all([
      headline.boundingBox(),
      subtitle.boundingBox(),
      actions.boundingBox(),
      yoke.boundingBox(),
      headline.evaluate((element) => {
        const range = document.createRange();

        range.selectNodeContents(element);

        return {
          fontSize: getComputedStyle(element).fontSize,
          lineCount: Array.from(range.getClientRects()).filter((rect) => rect.width > 0).length,
        };
      }),
    ]);

    const visibleHeadline = requiredBox(headlineBox);
    const visibleYoke = requiredBox(yokeBox);
    const corridor = visibleYoke.x - (visibleHeadline.x + visibleHeadline.width);

    expect(headlineMetrics).toEqual({ fontSize: '52px', lineCount: 3 });
    expect(corridor, `Measured medium optical corridor: ${corridor}px`).toBeGreaterThanOrEqual(56);
    expect(boxesOverlap(yokeBox, headlineBox)).toBe(false);
    expect(boxesOverlap(yokeBox, subtitleBox)).toBe(false);
    expect(boxesOverlap(yokeBox, actionsBox)).toBe(false);
    expect(
      await page.evaluate(
        () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
      ),
    ).toBeLessThanOrEqual(1024);
  });

  test('keeps each approved composition within its viewport and exposes mobile actions immediately', async ({
    page,
  }) => {
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 1024, height: 768 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/visual-lab/signal-lens');

      expect(
        await page.evaluate(
          () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
        ),
      ).toBeLessThanOrEqual(viewport.width);
    }

    const primaryAction = page.getByRole('link', { name: 'Enter the Observatory' });
    const secondaryAction = page.getByRole('link', { name: 'Read the Method' });
    const [primaryBox, secondaryBox] = await Promise.all([
      primaryAction.boundingBox(),
      secondaryAction.boundingBox(),
    ]);

    expect(requiredBox(primaryBox).y + requiredBox(primaryBox).height).toBeLessThanOrEqual(844);
    expect(requiredBox(secondaryBox).y + requiredBox(secondaryBox).height).toBeLessThanOrEqual(844);
    await expect(primaryAction).toBeInViewport();
    await expect(secondaryAction).toBeInViewport();
  });

  test('keeps the dedicated optical crop inside compact mobile viewports', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const instrument = requiredBox(
      await page.locator('[data-signal-lens-instrument] svg').boundingBox(),
    );

    expect(instrument.x).toBeGreaterThanOrEqual(0);
    expect(instrument.x + instrument.width).toBeLessThanOrEqual(320);
    expect(
      await page.evaluate(
        () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
      ),
    ).toBeLessThanOrEqual(320);
  });

  test('keeps the mobile observation axis clear of both action boundaries', async ({ page }) => {
    for (const reducedMotion of [false, true]) {
      if (reducedMotion) {
        await page.emulateMedia({ reducedMotion: 'reduce' });
      } else {
        await page.emulateMedia({ reducedMotion: 'no-preference' });
      }

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/visual-lab/signal-lens');

      if (!reducedMotion) {
        await page.waitForTimeout(12_000);
      }

      const axis = await svgPathEndpoints(
        page
          .locator('[data-signal-lens-coordinate-layout="mobile"] [data-signal-lens-handoff-path]')
          .first(),
      );
      const actionRightEdges = await page
        .locator('[data-signal-lens-copy] a')
        .evaluateAll((actions) => actions.map((action) => action.getBoundingClientRect().right));
      const geometry = `axis=${axis.end.x}; right=${actionRightEdges.join(',')}; gap=${actionRightEdges
        .map((actionRight) => axis.end.x - actionRight)
        .join(',')}`;

      expect(axis.end.x, geometry).toBeGreaterThanOrEqual(376);
      expect(axis.end.x).toBeLessThanOrEqual(380);
      for (const actionRight of actionRightEdges) {
        expect(actionRight).toBeGreaterThanOrEqual(352);
        expect(actionRight).toBeLessThanOrEqual(356);
        expect(axis.end.x - actionRight).toBeGreaterThanOrEqual(20);
      }
    }

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const axis = await svgPathEndpoints(
      page
        .locator('[data-signal-lens-coordinate-layout="mobile"] [data-signal-lens-handoff-path]')
        .first(),
    );
    const actions = await page.locator('[data-signal-lens-copy] a').evaluateAll((actionElements) =>
      actionElements.map((action) => {
        const box = action.getBoundingClientRect();

        return { height: box.height, right: box.right };
      }),
    );

    for (const action of actions) {
      expect(axis.end.x - action.right).toBeGreaterThanOrEqual(20);
      expect(action.height).toBeGreaterThanOrEqual(44);
    }
    expect(
      await page.evaluate(
        () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
      ),
    ).toBeLessThanOrEqual(320);
  });

  test('reduces the complete optical output and method transition to the approved visual weight', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const [stableOutputOpacity, methodPathOpacity] = await Promise.all([
      page
        .locator('[data-coordinate-path]')
        .first()
        .evaluate((path) => Number.parseFloat(getComputedStyle(path).opacity)),
      page
        .locator(
          '[data-signal-lens-coordinate-layout="mobile"] [data-signal-lens-mobile-convergence-path]',
        )
        .first()
        .evaluate((path) => Number.parseFloat(getComputedStyle(path).opacity)),
    ]);

    expect(
      stableOutputOpacity,
      `stable=${stableOutputOpacity}; method=${methodPathOpacity}`,
    ).toBeGreaterThanOrEqual(0.615);
    expect(
      stableOutputOpacity,
      `stable=${stableOutputOpacity}; method=${methodPathOpacity}`,
    ).toBeLessThanOrEqual(0.66);
    expect(methodPathOpacity).toBeGreaterThanOrEqual(0.85);
    expect(methodPathOpacity).toBeLessThanOrEqual(0.9);
  });
});
