import { afterEach, describe, expect, it } from 'vitest';

const originalBasePath = process.env.NEXT_PUBLIC_BASE_PATH;

afterEach(() => {
  if (originalBasePath === undefined) {
    delete process.env.NEXT_PUBLIC_BASE_PATH;
    return;
  }

  process.env.NEXT_PUBLIC_BASE_PATH = originalBasePath;
});

describe('withSiteBasePath', () => {
  it('keeps local paths root-relative when no deployment base path is configured', async () => {
    delete process.env.NEXT_PUBLIC_BASE_PATH;
    const { withSiteBasePath } = await import('../../src/lib/site-path');

    expect(withSiteBasePath('/en')).toBe('/en');
  });

  it('prefixes internal paths for a GitHub Pages project deployment', async () => {
    process.env.NEXT_PUBLIC_BASE_PATH = '/the-living-observatory';
    const { withSiteBasePath } = await import('../../src/lib/site-path');

    expect(withSiteBasePath('/observations/desktop-girlfriend')).toBe(
      '/the-living-observatory/observations/desktop-girlfriend',
    );
  });

  it('does not alter page-local anchors', async () => {
    process.env.NEXT_PUBLIC_BASE_PATH = '/the-living-observatory';
    const { withSiteBasePath } = await import('../../src/lib/site-path');

    expect(withSiteBasePath('#method')).toBe('#method');
  });
});
