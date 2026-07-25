import { expect, test } from '@playwright/test';

test.describe('Signal Lens visual lab', () => {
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
});
