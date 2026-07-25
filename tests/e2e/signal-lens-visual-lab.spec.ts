import { expect, test } from '@playwright/test';

const requiredBox = (
  box: Awaited<ReturnType<import('@playwright/test').Locator['boundingBox']>>,
) => {
  if (!box) {
    throw new Error('Expected an element with a rendered bounding box.');
  }

  return box;
};

test.describe('Signal Lens visual lab', () => {
  test('keeps the first frame readable while the signal lens settles into a static public record', async ({
    page,
  }) => {
    await page.clock.install({ time: new Date('2026-07-25T00:00:00Z') });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/visual-lab/signal-lens');

    const hero = page.locator('[data-signal-lens-hero]');
    const primaryAction = page.getByRole('button', { name: 'Enter the Observatory' });

    await expect(
      page.getByRole('heading', { name: 'Observe where intelligence meets everyday life.' }),
    ).toBeVisible();
    await expect(primaryAction).toBeVisible();
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'capture');

    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.documentElement).overflowY))
      .not.toBe('hidden');

    await page.clock.fastForward(2_000);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'refract');

    await page.clock.fastForward(5_000);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'scan');
    await expect(page.locator('[data-instrument-part="signal-scan"]')).toHaveCount(1);

    await page.clock.fastForward(1_000);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'pointer');
    await hero.hover({ position: { x: 900, y: 300 } });
    await expect
      .poll(() =>
        hero.evaluate((element) => element.style.getPropertyValue('--signal-lens-tick-x')),
      )
      .not.toBe('0px');

    await page.clock.fastForward(1_000);
    await primaryAction.focus();
    await expect(hero).toHaveAttribute('data-signal-lens-primary-proximity', 'true');
    await expect
      .poll(() =>
        page
          .locator('[data-instrument-part="rectangular-slit"]')
          .evaluate((element) => getComputedStyle(element).filter),
      )
      .toContain('brightness');

    await page.clock.fastForward(2_000);
    await expect(hero).toHaveAttribute('data-signal-lens-entrance', 'complete');
    await expect(page.getByText('PUBLIC OBSERVATIONS 路 0', { exact: true })).toBeVisible();
    await expect(page.locator('[data-instrument-part="signal-scan"]')).toHaveCount(0);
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
    const menu = page.getByRole('button', { name: 'Menu', exact: true });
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
    await expect(menu).toBeVisible();
  });

  test('keeps mobile header controls in reading order and switches preview from the keyboard', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/visual-lab/signal-lens');

    const wordmark = page.locator('[data-signal-lens-wordmark]');
    const english = page.getByRole('button', { name: 'EN', exact: true });
    const chinese = page.getByRole('button', { name: '中文', exact: true });
    const menu = page.getByRole('button', { name: 'Menu', exact: true });
    const copy = page.locator('[data-signal-lens-copy]');

    await page.keyboard.press('Tab');
    await expect(wordmark).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(english).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(chinese).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(menu).toBeFocused();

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
      .locator('[data-signal-lens-copy] button')
      .evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().y));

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
});
