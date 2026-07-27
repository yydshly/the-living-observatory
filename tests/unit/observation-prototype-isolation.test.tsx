import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import IndexPage from '../../app/[locale]/index/page';
import LocaleHomePage from '../../app/[locale]/page';
import { contentRegistry } from '../../src/content/examples';

describe('internal observation prototype isolation', () => {
  it('keeps only OH-01 public while pending records remain absent from the Homepage', async () => {
    expect(
      contentRegistry.observations.find((observation) => observation.missionId === 'OH-01'),
    ).toMatchObject({ readiness: 'ready', publicationStatus: 'published' });
    expect(
      contentRegistry.assets.filter((asset) => asset.associatedObservationIds.includes('OH-01')),
    ).toMatchObject([{ publicationStatus: 'published' }]);

    const markup = renderToStaticMarkup(
      await LocaleHomePage({ params: Promise.resolve({ locale: 'en' }) }),
    );

    expect(markup).toContain('data-route-shell="locale-home"');
    expect(markup).toContain('/observations/desktop-girlfriend');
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
