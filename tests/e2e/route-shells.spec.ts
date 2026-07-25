import { expect, test } from '@playwright/test';

test.describe('baseline routes', () => {
  test('serves the documented locale shells', async ({ page }) => {
    for (const [path, shell] of [
      ['/en', 'locale-home'],
      ['/zh', 'locale-home'],
      ['/en/index', 'locale-index'],
    ]) {
      const response = await page.goto(path);

      expect(response?.ok()).toBe(true);
      await expect(page.locator(`main[data-route-shell="${shell}"]`)).toBeAttached();
      await expect(page.locator('a[href="/observations"]')).toHaveCount(0);
      await expect(page.locator('a[href^="/observations/"]')).toHaveCount(0);
    }
  });

  test('serves the custom not-found shell for an unknown route', async ({ page }) => {
    const response = await page.goto('/en/unknown-route');

    expect(response?.status()).toBe(404);
    await expect(page.locator('main[data-route-state="not-found"]')).toBeAttached();
  });
});
