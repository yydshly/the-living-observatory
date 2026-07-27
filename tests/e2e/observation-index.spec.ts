import { expect, test } from '@playwright/test';

test.describe('internal observation index', () => {
  test('renders noindex,nofollow robots metadata', async ({ page }) => {
    const response = await page.goto('/observations');

    expect(response?.ok()).toBe(true);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex,nofollow',
    );
  });

  test('renders four ready records and one pending record without exposing pending routes publicly', async ({
    page,
  }) => {
    const response = await page.goto('/observations');

    expect(response?.ok()).toBe(true);
    await expect(
      page.locator('main[data-route-shell="internal-observation-index"]'),
    ).toBeAttached();
    await expect(page.getByText('Ready 4', { exact: true })).toBeAttached();
    await expect(page.getByText('Pending 1', { exact: true })).toBeAttached();
    await expect(page.getByText('Draft 0', { exact: true })).toBeAttached();
    await expect(page.locator('ol > li')).toHaveCount(5);
    await expect(
      page.getByText('Pending — source material and publication approval required'),
    ).toHaveCount(1);
    await expect(page.locator('a[href="/observations/companion-habitat"]')).toHaveCount(0);
    await expect(page.locator('a')).toHaveCount(0);

    const publicIndexResponse = await page.goto('/en/index');

    expect(publicIndexResponse?.ok()).toBe(true);
    await expect(page.locator('a[href="/observations"]')).toHaveCount(0);
    await expect(page.locator('a[href="/observations/desktop-girlfriend"]')).toHaveCount(1);
    for (const pendingSlug of [
      'companion-habitat',
      'signal-scanner',
      'voice-chamber',
      'emotion-cinema',
      'autonomous-core',
    ]) {
      await expect(page.locator(`a[href="/observations/${pendingSlug}"]`)).toHaveCount(0);
    }
  });
});
