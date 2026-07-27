import { expect, test } from '@playwright/test';

const observationPath = '/observations/desktop-girlfriend';
const fieldNotePath = '/field-notes/desktop-girlfriend-source-record';
const sourceUrl =
  'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md';
const phase2Records = [
  {
    path: '/observations/ai-frontier-radar',
    sources: [
      'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
    ],
  },
  {
    path: '/observations/video-capability-lab',
    sources: [
      'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
      'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md',
    ],
  },
  {
    path: '/observations/mcp-2099-agent-console',
    sources: [
      'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
    ],
  },
] as const;

test.describe('published public content', () => {
  test('lists the published record on both locale homes instead of a zero state', async ({
    page,
  }) => {
    for (const path of ['/en', '/zh']) {
      await page.goto(path);

      await expect(page.locator(`a[href="${observationPath}"]`)).toBeVisible();
      for (const record of phase2Records) {
        await expect(page.locator(`a[href="${record.path}"]`)).toBeVisible();
      }
      await expect(page.locator(`a[href="${fieldNotePath}"]`)).toBeVisible();
      await expect(page.locator('#public-observations-zero-heading')).toHaveCount(0);
      await expect(page.getByText('Voice Chamber', { exact: true })).toHaveCount(0);
    }

    await page.goto('/zh');
    await expect(page.locator(`a[href="${observationPath}"]`)).toHaveText(
      '\u9605\u8bfb\u89c2\u5bdf\u8bb0\u5f55',
    );
  });

  test('renders the public Observation with a keyboard-reachable commit-pinned source', async ({
    page,
  }) => {
    await page.goto(observationPath);
    await expect(page.locator('[data-route-shell="public-observation"]')).toBeVisible();

    const source = page.locator(`a[href="${sourceUrl}"]`);
    await expect(source).toBeVisible();
    await source.focus();
    await expect(source).toBeFocused();

    const popupPromise = page.waitForEvent('popup');
    await source.press('Enter');
    const popup = await popupPromise;
    await expect(popup).toHaveURL(sourceUrl);
    await popup.close();
  });

  test('renders the public Field Note source record with a keyboard-reachable commit-pinned source', async ({
    page,
  }) => {
    await page.goto(fieldNotePath);
    await expect(page.locator('[data-route-shell="public-field-note"]')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Desktop Girlfriend source record' }),
    ).toBeVisible();
    await expect(
      page.getByText(
        'This research record preserves the commit-pinned public README used for OH-01.',
      ),
    ).toBeVisible();

    const source = page.locator(`a[href="${sourceUrl}"]`);
    await expect(source).toBeVisible();
    await source.focus();
    await expect(source).toBeFocused();

    const popupPromise = page.waitForEvent('popup');
    await source.press('Enter');
    const popup = await popupPromise;
    await expect(popup).toHaveURL(sourceUrl);
    await popup.close();
  });

  test('renders each Phase 2 source record with keyboard-reachable pinned README links', async ({
    page,
  }) => {
    for (const record of phase2Records) {
      await page.goto(record.path);
      await expect(page.locator('[data-route-shell="public-observation"]')).toBeVisible();

      const sourceLinks = page.locator(
        '[data-observation-source-links="true"] [data-observation-source-link="true"]',
      );
      await expect(sourceLinks).toHaveCount(record.sources.length);

      for (const url of record.sources) {
        const source = page.locator(`a[href="${url}"]`);
        await expect(source).toBeVisible();
        await source.focus();
        await expect(source).toBeFocused();
      }

      if (record.path === '/observations/video-capability-lab') {
        const primaryBounds = await sourceLinks.nth(0).boundingBox();
        const supportingBounds = await sourceLinks.nth(1).boundingBox();

        expect(primaryBounds).not.toBeNull();
        expect(supportingBounds).not.toBeNull();
        expect(supportingBounds!.y).toBeGreaterThan(primaryBounds!.y);
      }
    }
  });

  test('keeps the internal registry and Visual Lab noindexed and unlinked from public homes', async ({
    page,
  }) => {
    for (const path of ['/en', '/zh']) {
      await page.goto(path);
      await expect(page.locator('a[href="/observations"]')).toHaveCount(0);
      await expect(page.locator('a[href^="/visual-lab"]')).toHaveCount(0);
    }

    for (const path of ['/observations', '/visual-lab/signal-lens']) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        /noindex.*nofollow/,
      );
    }

    const pendingResponse = await page.goto('/observations/voice-chamber');
    expect(pendingResponse?.status()).toBe(404);
    await expect(page.getByText('Voice Chamber', { exact: true })).toHaveCount(0);
  });

  test('fits public homes without horizontal overflow at 390px and 320px', async ({ page }) => {
    for (const width of [390, 320]) {
      for (const path of ['/en', '/zh']) {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(path);

        expect(
          await page.evaluate(
            () => document.scrollingElement?.scrollWidth ?? document.documentElement.scrollWidth,
          ),
        ).toBeLessThanOrEqual(width);
      }
    }
  });

  test('completes the reduced-motion Home entrance at first paint', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const path of ['/en', '/zh']) {
      await page.goto(path);

      await expect(page.locator('[data-homepage-hero]')).toHaveAttribute(
        'data-homepage-entrance',
        'complete',
      );
      await expect(page.locator('[data-homepage-hero] figure')).toHaveAttribute(
        'data-signal-lens-entrance',
        'complete',
      );
    }
  });
});
