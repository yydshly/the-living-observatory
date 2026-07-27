import { expect, test } from '@playwright/test';

test.describe('internal observation prototype', () => {
  test('is directly accessible while unrelated observation slugs remain not found', async ({
    page,
  }) => {
    const prototypeResponse = await page.goto('/observations/companion-habitat');

    expect(prototypeResponse?.ok()).toBe(true);
    await expect(
      page.locator('main[data-route-shell="internal-observation-prototype"]'),
    ).toBeAttached();
    await expect(page.getByLabel('Pending research status')).toBeAttached();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex.*nofollow/,
    );

    const indexResponse = await page.goto('/en/index');

    expect(indexResponse?.ok()).toBe(true);
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator('[data-route-shell="locale-home"]')).toBeAttached();
    await expect(page.locator('a[href="/observations/companion-habitat"]')).toHaveCount(0);

    const unknownResponse = await page.goto('/observations/signal-scanner');

    expect(unknownResponse?.status()).toBe(404);
    await expect(page.locator('main[data-route-state="not-found"]')).toBeAttached();
  });
});
