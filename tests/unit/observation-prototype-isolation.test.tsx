import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import IndexPage from '../../app/[locale]/index/page';
import { contentRegistry } from '../../src/content/examples';

describe('internal observation prototype isolation', () => {
  it('keeps OH-01 pending and leaves the public index without the direct route', () => {
    expect(
      contentRegistry.observations.some(
        (observation) => observation.missionId === 'OH-01' && observation.readiness === 'ready',
      ),
    ).toBe(false);
    expect(
      contentRegistry.assets.filter((asset) => asset.associatedObservationIds.includes('OH-01')),
    ).toEqual([]);

    const markup = renderToStaticMarkup(createElement(IndexPage));

    expect(markup).not.toContain('/observations/companion-habitat');
  });
});
