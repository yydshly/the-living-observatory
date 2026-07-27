import { expect, test } from '@playwright/test';

import {
  assertHomepageReviewArtifactBoundary,
  captureHomepageArtifact,
  recordHomepageScrollArtifact,
} from './homepage-review-artifacts';

const clockStart = new Date('2026-07-25T00:00:00Z');

async function openHomepageAt(
  page: import('@playwright/test').Page,
  viewport: { width: number; height: number },
  elapsedMilliseconds: number,
  reducedMotion = false,
  path = '/en',
) {
  await page.setViewportSize(viewport);
  await page.emulateMedia({ reducedMotion: reducedMotion ? 'reduce' : 'no-preference' });
  await page.clock.install({ time: clockStart });
  await page.goto(path);
  await page.clock.fastForward(elapsedMilliseconds);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('[data-homepage-hero] h1')).toBeVisible();
}

async function scrollToSection(page: import('@playwright/test').Page, selector: string) {
  await page.locator(selector).scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
}

test.describe('Homepage browser acceptance', () => {
  test('renders complete locale-specific copy, SEO metadata, and direct readable content', async ({
    browser,
    page,
  }) => {
    const copy = [
      {
        path: '/en',
        lang: 'en',
        headline: 'Observe where intelligence meets everyday life.',
        method: 'Build to Understand',
      },
      {
        path: '/zh',
        lang: 'zh-CN',
        headline:
          '\u89c2\u5bdf\u667a\u80fd\u4e0e\u65e5\u5e38\u751f\u6d3b\u76f8\u9047\u7684\u5730\u65b9\u3002',
        method: '\u901a\u8fc7\u6784\u5efa\u6765\u7406\u89e3',
      },
    ] as const;

    for (const locale of copy) {
      await page.goto(locale.path);
      await expect(page.locator('[data-route-shell="locale-home"]')).toHaveAttribute(
        'lang',
        locale.lang,
      );
      await expect(page.locator('[data-homepage-hero] h1')).toHaveText(locale.headline);
      await expect(page.locator('#method h2')).toHaveText(locale.method);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', locale.path);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
        'href',
        '/en',
      );
      await expect(page.locator('link[rel="alternate"][hreflang="zh-CN"]')).toHaveAttribute(
        'href',
        '/zh',
      );
    }

    const noScript = await browser.newContext({ javaScriptEnabled: false });
    const noScriptPage = await noScript.newPage();
    try {
      await noScriptPage.emulateMedia({ reducedMotion: 'reduce' });
      for (const path of ['/en', '/zh']) {
        await noScriptPage.goto(path, { waitUntil: 'domcontentloaded', timeout: 2_400 });
        await expect(noScriptPage.locator('[data-homepage-hero] h1')).toBeVisible();
        await expect(noScriptPage.locator('[data-homepage-hero] a[href="#method"]')).toBeVisible();
        await expect(
          noScriptPage.locator('[data-homepage-hero] a[href="#observer"]'),
        ).toBeVisible();
      }
    } finally {
      await noScript.close();
    }
  });

  test('keeps the headline and both public actions visible at initial and stable states', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.clock.install({ time: clockStart });

    for (const path of ['/en', '/zh']) {
      await page.goto(path);
      const headline = page.locator('[data-homepage-hero] h1');
      const actions = page.locator('[data-homepage-hero] a[href^="#"]');

      await expect(headline).toBeVisible();
      await expect(actions).toHaveCount(2);
      for (const action of await actions.all()) {
        await expect(action).toBeVisible();
      }

      await page.clock.fastForward(2_400);

      await expect(headline).toBeVisible();
      for (const action of await actions.all()) {
        await expect(action).toBeVisible();
      }
    }
  });

  test('preserves only approved public hashes in desktop and mobile locale links', async ({
    page,
  }) => {
    for (const [viewport, useMobileMenu] of [
      [{ width: 1440, height: 900 }, false],
      [{ width: 390, height: 844 }, true],
    ] as const) {
      await page.setViewportSize(viewport);
      await page.goto('/en');
      await page.locator('[data-homepage-hero] a[href="#method"]').click();
      await expect(page).toHaveURL(/\/en#method$/);

      const header = page.locator('header');
      if (useMobileMenu) {
        await header.locator('details summary').click();
      }

      const link = useMobileMenu
        ? header.locator(
            'details [data-testid="homepage-mobile-locale-links"] a[href="/zh#method"]',
          )
        : header.locator('[data-homepage-header-control][href="/zh#method"]:visible');
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(/\/zh#method$/);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    for (const hash of ['#unknown', '#method?unsafe']) {
      await page.goto(`/en${hash}`);
      const header = page.locator('header');
      const menu = header.locator('details');
      if (!(await menu.evaluate((element) => element.open))) {
        await menu.locator('summary').click();
      }
      await expect(
        header.locator('details [data-testid="homepage-mobile-locale-links"] a[href="/zh"]'),
      ).toBeVisible();
    }
  });

  test('redirects the root and locale compatibility indexes to their public homes', async ({
    page,
  }) => {
    for (const [source, destination] of [
      ['/', '/en'],
      ['/en/index', '/en'],
      ['/zh/index', '/zh'],
    ]) {
      const response = await page.goto(source);
      expect(response?.ok()).toBe(true);
      await expect(page).toHaveURL(new RegExp(`${destination}$`));
    }
  });

  test('activates the public CTA targets and mobile keyboard controls', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en');

    const menu = page.locator('header details');
    const summary = menu.locator('summary');
    await summary.focus();
    await summary.press('Enter');
    await expect(menu).toHaveAttribute('open', '');

    const mobileLocaleLinks = menu.getByTestId('homepage-mobile-locale-links');
    await expect(mobileLocaleLinks.getByRole('link', { name: '中文' })).toBeVisible();
    await mobileLocaleLinks.getByRole('link', { name: '中文' }).focus();
    await mobileLocaleLinks.getByRole('link', { name: '中文' }).press('Enter');
    await expect(page).toHaveURL(/\/zh$/);

    await page.goto('/en');
    const methodAction = page.locator('[data-homepage-hero] a[href="#method"]');
    await methodAction.focus();
    await methodAction.press('Enter');
    await expect(page).toHaveURL(/#method$/);
    await expect(page.locator('#method')).toBeInViewport();

    await page.goto('/en');
    const observerAction = page.locator('[data-homepage-hero] a[href="#observer"]');
    await observerAction.focus();
    await observerAction.press('Enter');
    await expect(page).toHaveURL(/#observer$/);
    await expect(page.locator('#observer')).toBeInViewport();

    await page.locator('#contact a[href="https://github.com/yydshly"]').focus();
    await expect(page.locator('#contact a[href="https://github.com/yydshly"]')).toBeFocused();
  });

  test('keeps the public boundary to anchors, published records, locale routes, and the single GitHub contact', async ({
    page,
  }) => {
    for (const path of ['/en', '/zh']) {
      await page.goto(path);
      await expect(page.locator('form')).toHaveCount(0);
      await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
      await expect(page.locator('a[href="https://github.com/yydshly"]')).toHaveCount(1);
      await expect(page.locator('a[href="/observations/desktop-girlfriend"]')).toHaveCount(1);
      await expect(page.locator('a[href="/observations/ai-frontier-radar"]')).toHaveCount(1);
      await expect(page.locator('a[href="/observations/video-capability-lab"]')).toHaveCount(1);
      await expect(page.locator('a[href="/observations/mcp-2099-agent-console"]')).toHaveCount(1);
      await expect(
        page.locator('a[href="/field-notes/desktop-girlfriend-source-record"]'),
      ).toHaveCount(1);
      await expect(page.locator('a[href="/observations"], a[href^="/visual-lab"]')).toHaveCount(0);
      await expect(page.getByText(/pending|project/i)).toHaveCount(0);
      await expect(page.getByText('Voice Chamber', { exact: true })).toHaveCount(0);

      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect(
        hrefs.every(
          (href) =>
            href?.startsWith('#') ||
            href === '/en' ||
            href === '/zh' ||
            href === '/observations/desktop-girlfriend' ||
            href === '/observations/ai-frontier-radar' ||
            href === '/observations/video-capability-lab' ||
            href === '/observations/mcp-2099-agent-console' ||
            href === '/field-notes/desktop-girlfriend-source-record' ||
            href === 'https://github.com/yydshly',
        ),
      ).toBe(true);
    }
  });

  test('renders the complete static reduced-motion Hero before the 2.4-second stable frame', async ({
    page,
  }) => {
    await openHomepageAt(page, { width: 390, height: 844 }, 0, true);
    await expect(page.locator('[data-homepage-hero]')).toHaveAttribute(
      'data-homepage-entrance',
      'complete',
    );
    await expect(page.locator('[data-homepage-hero] figure')).toHaveAttribute(
      'data-signal-lens-entrance',
      'complete',
    );
    await expect(page.locator('[data-homepage-hero] h1')).toBeVisible();
  });
});

test.describe('Homepage review artifacts', () => {
  test('captures the deterministic review matrix and complete desktop/mobile scroll recordings', async ({
    browser,
    page,
  }) => {
    test.setTimeout(90_000);

    await openHomepageAt(page, { width: 1440, height: 900 }, 0);
    await captureHomepageArtifact(page, 'homepage-1440-hero-initial.png');
    await page.clock.fastForward(1_100);
    await captureHomepageArtifact(page, 'homepage-1440-hero-mid.png');
    await page.clock.fastForward(1_300);
    await captureHomepageArtifact(page, 'homepage-1440-hero-stable.png');
    await scrollToSection(page, '[data-homepage-optical-handoff]');
    await captureHomepageArtifact(page, 'homepage-1440-first-scroll.png');
    await scrollToSection(page, '[data-homepage-research-coordinates]');
    await captureHomepageArtifact(page, 'homepage-1440-main-sections.png');
    await scrollToSection(page, 'footer');
    await captureHomepageArtifact(page, 'homepage-1440-footer.png');
    await openHomepageAt(page, { width: 1440, height: 900 }, 2_400);
    await scrollToSection(page, '#status');
    await captureHomepageArtifact(page, 'homepage-1440-en-published-records.png');
    await openHomepageAt(page, { width: 1440, height: 900 }, 2_400, false, '/zh');
    await scrollToSection(page, '#status');
    await captureHomepageArtifact(page, 'homepage-1440-zh-published-records.png');

    await openHomepageAt(page, { width: 1024, height: 768 }, 2_400);
    await captureHomepageArtifact(page, 'homepage-1024-hero-stable.png');
    await scrollToSection(page, '[data-homepage-optical-handoff]');
    await captureHomepageArtifact(page, 'homepage-1024-first-scroll.png');

    await openHomepageAt(page, { width: 390, height: 844 }, 2_400);
    await captureHomepageArtifact(page, 'homepage-390-hero-stable.png');
    await scrollToSection(page, '[data-homepage-optical-handoff]');
    await captureHomepageArtifact(page, 'homepage-390-first-scroll.png');
    await scrollToSection(page, '#contact');
    await captureHomepageArtifact(page, 'homepage-390-about-contact.png');

    await openHomepageAt(page, { width: 320, height: 844 }, 2_400);
    await captureHomepageArtifact(page, 'homepage-320-hero.png');
    expect(
      await page.evaluate(
        () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
      ),
    ).toBeLessThanOrEqual(320);
    await captureHomepageArtifact(page, 'homepage-320-no-overflow.png');

    await openHomepageAt(page, { width: 1440, height: 900 }, 0, true);
    await captureHomepageArtifact(page, 'homepage-1440-reduced-motion.png');
    await openHomepageAt(page, { width: 390, height: 844 }, 0, true);
    await captureHomepageArtifact(page, 'homepage-390-reduced-motion.png');

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/observations/desktop-girlfriend');
    await page.evaluate(async () => document.fonts.ready);
    await expect(page.locator('[data-route-shell="public-observation"]')).toBeVisible();
    await captureHomepageArtifact(page, 'observation-1440.png');

    await page.goto('/field-notes/desktop-girlfriend-source-record');
    await page.evaluate(async () => document.fonts.ready);
    await expect(page.locator('[data-route-shell="public-field-note"]')).toBeVisible();
    await captureHomepageArtifact(page, 'field-note-1440.png');

    await recordHomepageScrollArtifact(browser, 'homepage-desktop-scroll.webm', {
      width: 1440,
      height: 900,
    });
    await recordHomepageScrollArtifact(browser, 'homepage-mobile-scroll.webm', {
      width: 390,
      height: 844,
    });
    await assertHomepageReviewArtifactBoundary();
  });
});
