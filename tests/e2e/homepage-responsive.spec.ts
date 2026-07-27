import { expect, test } from '@playwright/test';

const requiredBox = (
  box: Awaited<ReturnType<import('@playwright/test').Locator['boundingBox']>>,
) => {
  if (!box) {
    throw new Error('Expected an element with a rendered bounding box.');
  }

  return box;
};

const handoffAxisX = async (page: import('@playwright/test').Page) =>
  page
    .locator(
      '[data-homepage-optical-handoff] [data-homepage-coordinate-layout="mobile"] [data-signal-lens-handoff-path]',
    )
    .first()
    .evaluate((path) => {
      const svgPath = path as SVGPathElement;
      const matrix = svgPath.getScreenCTM();

      if (!matrix) {
        throw new Error('Expected the mobile handoff path to have a screen transform.');
      }

      const end = svgPath.getPointAtLength(svgPath.getTotalLength());

      return end.x * matrix.a + end.y * matrix.c + matrix.e;
    });

const actionBoxes = async (page: import('@playwright/test').Page) =>
  Promise.all(
    (await page.locator('[data-homepage-hero] a[href^="#"]').all()).map(async (action) =>
      requiredBox(await action.boundingBox()),
    ),
  );

const headerControlBoxes = async (page: import('@playwright/test').Page) =>
  page.locator('header [data-homepage-header-control]:visible').evaluateAll((controls) =>
    controls.map((control) => {
      const box = control.getBoundingClientRect();

      return {
        bottom: box.bottom,
        height: box.height,
        right: box.right,
        width: box.width,
      };
    }),
  );

const intersects = (
  first: { height: number; width: number; x: number; y: number },
  second: { height: number; width: number; x: number; y: number },
) =>
  first.x < second.x + second.width &&
  first.x + first.width > second.x &&
  first.y < second.y + second.height &&
  first.y + first.height > second.y;

test.describe('Homepage responsive geometry', () => {
  test('renders a complete reduced-motion Lens frame before JavaScript can hydrate', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();

    try {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/en');

      await expect(page.locator('[data-homepage-hero] h1')).toBeVisible();
      await expect(page.locator('[data-homepage-hero] a[href^="#"]')).toHaveCount(2);
      await expect(
        page.locator('[data-homepage-hero] [data-instrument-part="signal-filament"]'),
      ).toBeVisible();
      await expect(page.locator('[data-homepage-hero] [data-coordinate-path]')).toHaveCount(4);

      const outputOpacities = await page
        .locator('[data-homepage-hero] [data-coordinate-path]')
        .evaluateAll((paths) =>
          paths.map((path) => Number.parseFloat(getComputedStyle(path).opacity)),
        );

      expect(outputOpacities).toEqual([0.64, 0.64, 0.64, 0.64]);
    } finally {
      await context.close();
    }
  });

  test('keeps reduced-motion titles stable and inside the first mobile viewport without hydration', async ({
    browser,
  }) => {
    for (const width of [320, 390]) {
      const context = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width, height: 844 },
      });
      const page = await context.newPage();

      try {
        await page.emulateMedia({ reducedMotion: 'reduce' });

        for (const path of ['/en', '/zh']) {
          await page.goto(path);
          const title = requiredBox(await page.locator('[data-homepage-hero] h1').boundingBox());
          const computed = await page.locator('[data-homepage-hero] h1').evaluate((heading) => {
            const styles = getComputedStyle(heading);
            const heroStyles = getComputedStyle(heading.closest('[data-homepage-hero]')!);

            return {
              clipPath: styles.clipPath,
              opacity: styles.opacity,
              overflowX: heroStyles.overflowX,
              overflowY: heroStyles.overflowY,
              transform: styles.transform,
            };
          });

          expect(title.x).toBeGreaterThanOrEqual(0);
          expect(title.x + title.width).toBeLessThanOrEqual(width);
          expect(title.y).toBeGreaterThanOrEqual(0);
          expect(title.y + title.height).toBeLessThanOrEqual(844);
          expect(computed.opacity).toBe('1');
          expect(computed.transform).toBe('none');
          expect(computed.clipPath).toBe('none');
          expect(computed.overflowX).not.toBe('clip');
          expect(computed.overflowY).not.toBe('clip');
        }
      } finally {
        await context.close();
      }
    }
  });

  test('keeps the mobile eyebrow on its own rail and preserves CTA space at 390px and 320px', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      for (const path of ['/en', '/zh']) {
        await page.goto(path);

        const eyebrow = requiredBox(
          await page.locator('[data-homepage-hero] p').first().boundingBox(),
        );
        const eyebrowUsesHeroRail = await page
          .locator('[data-homepage-hero] p')
          .first()
          .evaluate(
            (element) => element.parentElement?.hasAttribute('data-homepage-hero') ?? false,
          );
        const lens = requiredBox(
          await page.locator('[data-homepage-hero] figure svg').boundingBox(),
        );
        const title = requiredBox(await page.locator('[data-homepage-hero] h1').boundingBox());
        const actions = await actionBoxes(page);
        const axisX = await handoffAxisX(page);
        const documentWidth = await page.evaluate(
          () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
        );

        expect(intersects(eyebrow, lens)).toBe(false);
        expect(intersects(eyebrow, title)).toBe(false);
        expect(eyebrow.y).toBeGreaterThanOrEqual(lens.y + lens.height);
        expect(eyebrow.y + eyebrow.height).toBeLessThanOrEqual(title.y);
        expect(eyebrowUsesHeroRail).toBe(true);
        expect(documentWidth).toBeLessThanOrEqual(width);
        for (const action of actions) {
          expect(action.height).toBeGreaterThanOrEqual(44);
          expect(axisX - (action.x + action.width)).toBeGreaterThanOrEqual(20);
        }
      }
    }
  });

  test('keeps reduced-motion overflow clipped outside the mobile composition', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const viewport of [
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/en');
      expect(
        await page
          .locator('[data-homepage-hero]')
          .evaluate((hero) => getComputedStyle(hero).overflowX),
      ).toBe('clip');
    }
  });

  test('wraps the English public Observation heading only at word boundaries on mobile', async ({
    page,
  }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/en');

      const observationLineTops = await page
        .locator('#public-observations-heading')
        .evaluate((heading) => {
          const text = heading.textContent ?? '';
          const observationWord = 'Observations';
          const start = text.indexOf(observationWord);

          return Array.from({ length: observationWord.length }, (_, offset) => {
            const range = document.createRange();
            range.setStart(heading.firstChild!, start + offset);
            range.setEnd(heading.firstChild!, start + offset + 1);
            return range.getBoundingClientRect().top;
          });
        });
      const documentWidth = await page.evaluate(
        () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
      );

      expect([...new Set(observationLineTops.map((top) => Math.round(top)))]).toHaveLength(1);
      expect(documentWidth).toBeLessThanOrEqual(width);
      await expect(page.locator('#public-observations-zero-heading')).toHaveCount(0);
    }
  });

  test('keeps the current reduced-motion capture state visibly populated at 390px', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en');

    const lens = page.locator('[data-homepage-hero] figure svg');
    const headline = page.locator('[data-homepage-hero] h1');
    const actions = page.locator('[data-homepage-hero] a[href^="#"]');

    await expect(lens).toBeVisible();
    await expect(headline).toBeVisible();
    await expect(actions).toHaveCount(2);
    for (const action of await actions.all()) {
      await expect(action).toBeVisible();
    }

    expect(requiredBox(await lens.boundingBox()).height).toBeGreaterThan(0);
    expect(requiredBox(await headline.boundingBox()).height).toBeGreaterThan(0);
  });

  test('limits word-preserving heading behavior to English public observations', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 844 });

    await page.goto('/en');
    expect(
      await page
        .locator('#public-observations-heading')
        .evaluate((heading) => getComputedStyle(heading).overflowWrap),
    ).toBe('normal');
    expect(
      await page
        .locator('#public-field-notes-heading')
        .evaluate((heading) => getComputedStyle(heading).overflowWrap),
    ).toBe('anywhere');

    await page.goto('/zh');
    expect(
      await page
        .locator('#public-observations-heading')
        .evaluate((heading) => getComputedStyle(heading).overflowWrap),
    ).toBe('anywhere');
  });

  test('preserves the approved desktop and medium headline-to-Lens corridors', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en');

    const desktopCopy = requiredBox(
      await page.locator('[data-homepage-hero] h1').locator('..').boundingBox(),
    );
    const desktopLens = requiredBox(
      await page.locator('[data-homepage-hero] figure svg').boundingBox(),
    );
    const desktopHandoff = requiredBox(
      await page.locator('[data-homepage-optical-handoff]').boundingBox(),
    );

    expect(desktopCopy.x).toBeCloseTo(72, 0);
    expect(desktopCopy.y).toBeCloseTo(204, 0);
    expect(desktopCopy.width).toBeCloseTo(520, 0);
    expect(desktopLens.x).toBeCloseTo(732, 0);
    expect(desktopHandoff.height).toBeCloseTo(136, 0);

    await page.setViewportSize({ width: 1024, height: 768 });

    const mediumHeadline = requiredBox(await page.locator('[data-homepage-hero] h1').boundingBox());
    const mediumLens = requiredBox(
      await page.locator('[data-homepage-hero] figure svg').boundingBox(),
    );
    const mediumCopy = requiredBox(
      await page.locator('[data-homepage-hero] h1').locator('..').boundingBox(),
    );
    const mediumHandoff = requiredBox(
      await page.locator('[data-homepage-optical-handoff]').boundingBox(),
    );

    expect(mediumCopy.x).toBeCloseTo(48, 0);
    expect(mediumCopy.y).toBeCloseTo(190, 0);
    expect(mediumCopy.width).toBeCloseTo(430, 0);
    expect(mediumLens.x - (mediumHeadline.x + mediumHeadline.width)).toBeGreaterThanOrEqual(56);
    expect(mediumHandoff.height).toBeCloseTo(136, 0);
  });

  test('uses the independent 390px Lens-first composition and keeps every CTA clear of the axis', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en');

    const lens = requiredBox(await page.locator('[data-homepage-hero] figure svg').boundingBox());
    const copy = requiredBox(
      await page.locator('[data-homepage-hero] h1').locator('..').boundingBox(),
    );
    const axisX = await handoffAxisX(page);
    const actions = await actionBoxes(page);

    expect(lens.x).toBeCloseTo(122, 0);
    expect(copy.x).toBeCloseTo(20, 0);
    expect(axisX).toBeGreaterThanOrEqual(376);
    expect(axisX).toBeLessThanOrEqual(380);
    for (const action of actions) {
      expect(axisX - (action.x + action.width)).toBeGreaterThanOrEqual(24);
    }
  });

  test('keeps the dedicated 320px crop within bounds and preserves CTA targets', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/en');

    const lens = requiredBox(await page.locator('[data-homepage-hero] figure svg').boundingBox());
    const axisX = await handoffAxisX(page);
    const actions = await actionBoxes(page);
    const documentWidth = await page.evaluate(
      () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
    );
    expect(lens.x).toBeGreaterThanOrEqual(52);
    expect(lens.x + lens.width).toBeLessThanOrEqual(312);
    expect(axisX).toBeGreaterThanOrEqual(310);
    expect(axisX).toBeLessThanOrEqual(312);
    expect(documentWidth).toBeLessThanOrEqual(320);
    for (const action of actions) {
      expect(action.height).toBeGreaterThanOrEqual(44);
      expect(action.x + action.width).toBeLessThanOrEqual(284);
      expect(axisX - (action.x + action.width)).toBeGreaterThanOrEqual(24);
    }
  });

  test('keeps every mobile header control in bounds with 44px touch targets at 320px and 390px', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/en');
      await expect(page.locator('[data-homepage-wordmark-compact]')).toBeVisible();
      await expect(page.locator('[data-homepage-wordmark-full]')).toBeHidden();

      for (const control of await headerControlBoxes(page)) {
        expect(control.width).toBeGreaterThanOrEqual(44);
        expect(control.height).toBeGreaterThanOrEqual(44);
        expect(control.right).toBeLessThanOrEqual(width);
        expect(control.bottom).toBeLessThanOrEqual(64);
      }

      const menu = page.locator('header details');
      await menu.locator('summary').click();
      await expect(menu).toHaveAttribute('open', '');
      for (const control of await headerControlBoxes(page)) {
        expect(control.width).toBeGreaterThanOrEqual(44);
        expect(control.height).toBeGreaterThanOrEqual(44);
        expect(control.right).toBeLessThanOrEqual(width);
      }
    }
  });

  test('renders the complete static composition immediately when motion is reduced', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en');

    const hero = page.locator('[data-homepage-hero]');
    const headline = page.locator('[data-homepage-hero] h1');
    const axisX = await handoffAxisX(page);
    const actions = await actionBoxes(page);
    const before = await page
      .locator('[data-homepage-hero] [data-optical-plate]')
      .evaluateAll((plates) => plates.map((plate) => getComputedStyle(plate).transform));

    await expect(hero).toHaveAttribute('data-homepage-entrance', 'complete');
    await expect(page.locator('[data-homepage-hero] figure')).toHaveAttribute(
      'data-signal-lens-entrance',
      'complete',
    );
    await expect(headline).toBeVisible();
    expect(
      await headline.evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize)),
    ).toBeGreaterThanOrEqual(36);

    await page.mouse.move(380, 240);

    const after = await page
      .locator('[data-homepage-hero] [data-optical-plate]')
      .evaluateAll((plates) => plates.map((plate) => getComputedStyle(plate).transform));

    expect(after).toEqual(before);
    for (const action of actions) {
      expect(axisX - (action.x + action.width)).toBeGreaterThanOrEqual(24);
    }
  });
});
