import { expect, test } from '@playwright/test';

test.describe('localized homepage routes', () => {
  test('serves the localized Homepage with canonical and language alternates', async ({ page }) => {
    for (const [path, language] of [
      ['/en', 'en'],
      ['/zh', 'zh-CN'],
    ]) {
      const response = await page.goto(path);

      expect(response?.ok()).toBe(true);
      await expect(page.locator('[data-route-shell="locale-home"]')).toBeAttached();
      await expect(
        page.locator(`[data-route-shell="locale-home"][lang="${language}"]`),
      ).toBeAttached();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', path);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
        'href',
        '/en',
      );
      await expect(page.locator('link[rel="alternate"][hreflang="zh-CN"]')).toHaveAttribute(
        'href',
        '/zh',
      );
      await expect(page.locator('a[href="/observations"]')).toHaveCount(0);
      await expect(page.locator('a[href="/observations/desktop-girlfriend"]')).toHaveCount(1);
    }
  });

  test('redirects locale index compatibility paths', async ({ page }) => {
    for (const [source, destination] of [
      ['/en/index', '/en'],
      ['/zh/index', '/zh'],
    ]) {
      await page.goto(source);

      await expect(page).toHaveURL(new RegExp(`${destination}$`));
    }
  });

  test('serves published document routes as canonical public pages', async ({ page }) => {
    for (const [path, shell] of [
      ['/observations/desktop-girlfriend', 'public-observation'],
      ['/field-notes/desktop-girlfriend-source-record', 'public-field-note'],
    ]) {
      const response = await page.goto(path);

      expect(response?.ok()).toBe(true);
      await expect(page.locator(`[data-route-shell="${shell}"]`)).toBeAttached();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', path);
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    }
  });

  test('serves the custom not-found shell for an unknown route', async ({ page }) => {
    const response = await page.goto('/en/unknown-route');

    expect(response?.status()).toBe(404);
    await expect(page.locator('main[data-route-state="not-found"]')).toBeAttached();
  });
});
