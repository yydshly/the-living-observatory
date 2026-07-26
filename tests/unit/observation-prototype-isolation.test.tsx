import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import IndexPage from '../../app/[locale]/index/page';
import LocaleHomePage from '../../app/[locale]/page';
import { contentRegistry } from '../../src/content/examples';

describe('internal observation prototype isolation', () => {
  it('keeps OH-01 pending and leaves the public Homepage without the direct route', async () => {
    expect(
      contentRegistry.observations.some(
        (observation) => observation.missionId === 'OH-01' && observation.readiness === 'ready',
      ),
    ).toBe(false);
    expect(
      contentRegistry.assets.filter((asset) => asset.associatedObservationIds.includes('OH-01')),
    ).toEqual([]);

    const markup = renderToStaticMarkup(
      await LocaleHomePage({ params: Promise.resolve({ locale: 'en' }) }),
    );

    expect(markup).toContain('data-route-shell="locale-home"');
    expect(markup).not.toContain('/observations/companion-habitat');

    try {
      await IndexPage({ params: Promise.resolve({ locale: 'en' }) });
    } catch (error) {
      expect(error).toMatchObject({ digest: 'NEXT_REDIRECT;replace;/en;307;' });
      return;
    }

    throw new Error('Expected the locale index route to redirect.');
  });
});
