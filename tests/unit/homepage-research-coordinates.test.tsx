import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { HomepageOpticalHandoff } from '../../src/features/homepage/HomepageOpticalHandoff';
import { HomepageResearchCoordinates } from '../../src/features/homepage/HomepageResearchCoordinates';
import { getHomepageContent } from '../../src/features/homepage/content';

describe('Homepage research coordinates', () => {
  it('carries the public Hero outputs into four named research coordinates', () => {
    const content = getHomepageContent('en');
    const markup = renderToStaticMarkup(
      <>
        <HomepageOpticalHandoff />
        <HomepageResearchCoordinates
          coordinates={content.coordinates}
          proposition={content.proposition}
        />
      </>,
    );

    expect(markup).toContain('data-homepage-optical-handoff');
    expect(markup.match(/data-signal-lens-handoff-path/g)).toHaveLength(12);
    expect(markup).toContain('data-homepage-research-coordinates');
    expect(markup.match(/data-homepage-coordinate=/g)).toHaveLength(4);

    for (const id of ['presence', 'perception', 'expression', 'agency']) {
      expect(markup).toContain(`data-signal-lens-coordinate-id="${id}"`);
    }

    expect(markup).toContain('<ul');
    for (const coordinate of content.coordinates) {
      expect(markup).toContain(coordinate.label);
      expect(markup).toContain(coordinate.description);
    }
    expect(markup).not.toContain('INTERNAL_PENDING_CONTENT_SENTINEL');
  });

  it('anchors every mobile connector to its matching stacked coordinate row', () => {
    const content = getHomepageContent('en');
    const markup = renderToStaticMarkup(
      <HomepageResearchCoordinates
        coordinates={content.coordinates}
        proposition={content.proposition}
      />,
    );

    expect(markup).toContain('data-signal-lens-mobile-observation-axis');

    for (const coordinate of content.coordinates) {
      const rowStart = markup.indexOf(
        `data-homepage-coordinate="true" data-signal-lens-coordinate-id="${coordinate.id}"`,
      );
      const nextRowStart = markup.indexOf('data-homepage-coordinate="true"', rowStart + 1);
      const rowMarkup = markup.slice(rowStart, nextRowStart === -1 ? undefined : nextRowStart);

      expect(rowStart).toBeGreaterThanOrEqual(0);
      expect(rowMarkup).toContain('data-homepage-mobile-coordinate-connector');
      expect(rowMarkup).toContain(`data-signal-lens-coordinate-id="${coordinate.id}"`);
    }
  });
});
