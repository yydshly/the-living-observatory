import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import ObservationPrototypePage, {
  generateStaticParams,
  metadata,
} from '../../app/observations/[slug]/page';

describe('internal observation prototype route', () => {
  it('renders the bounded Companion Habitat research surface', async () => {
    expect(generateStaticParams()).toEqual([{ slug: 'companion-habitat' }]);
    expect(metadata.robots).toEqual({ index: false, follow: false });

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
});
