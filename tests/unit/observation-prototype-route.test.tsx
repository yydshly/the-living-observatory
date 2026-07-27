import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import * as observationRoute from '../../app/observations/[slug]/page';
import ObservationPrototypePage, {
  generateMetadata,
  generateStaticParams,
} from '../../app/observations/[slug]/page';

describe('observation detail route', () => {
  it('uses dynamic metadata as its only page metadata export', () => {
    expect(observationRoute).toHaveProperty('generateMetadata');
    expect(observationRoute).not.toHaveProperty('metadata');
  });

  it('keeps the Companion Habitat research surface internal and noindexed', async () => {
    expect(generateStaticParams()).toContainEqual({ slug: 'companion-habitat' });
    expect(
      await generateMetadata({ params: Promise.resolve({ slug: 'companion-habitat' }) }),
    ).toMatchObject({ robots: { index: false, follow: false } });

    const page = await ObservationPrototypePage({
      params: Promise.resolve({ slug: 'companion-habitat' }),
    });
    const markup = renderToStaticMarkup(createElement(page.type, page.props));

    expect(markup).toContain('data-route-shell="internal-observation-prototype"');
    expect(markup).toContain('id="observation-content"');
    expect(markup).toContain('OH-01');
    expect(markup).toContain('Pending — internal prototype');
    expect(markup).toContain('Companion Habitat / Desktop Girlfriend');
    expect(markup).toContain('Research question — hypothesis');
    expect(markup).toContain('Can AI become a relationship that persists?');
    expect(markup).toContain('aria-label="Pending research status"');

    expect([...markup.matchAll(/data-research-stage="([^"]+)"/g)].map((match) => match[1])).toEqual(
      ['signal', 'question', 'hypothesis', 'experiment', 'experience', 'discovery', 'nextUnknown'],
    );

    for (const category of ['Confirmed', 'Partial', 'Hypothesis', 'Not verified']) {
      expect(markup).toContain(category);
    }

    expect(markup).not.toMatch(/<(?:img|video|audio)\b/i);
    expect(markup).not.toMatch(/https?:\/\//i);
  });

  it('notFound unknown and pending observation slugs', async () => {
    await expect(
      ObservationPrototypePage({ params: Promise.resolve({ slug: 'unknown-observation' }) }),
    ).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' });
    await expect(
      ObservationPrototypePage({ params: Promise.resolve({ slug: 'signal-scanner' }) }),
    ).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' });
  });
});
