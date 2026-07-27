import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getPublicFieldNotes, getPublicObservations } from '../../src/content/access';
import { Homepage } from '../../src/features/homepage/Homepage';
import { getHomepageContent } from '../../src/features/homepage/content';

describe('Homepage composition', () => {
  it('renders the public sections in the approved semantic order', () => {
    const markup = renderToStaticMarkup(
      <Homepage
        content={getHomepageContent('en')}
        publicState={{ observations: [], fieldNotes: [] }}
      />,
    );
    const order = [
      'data-homepage-hero',
      'data-homepage-research-coordinates',
      'id="method"',
      'id="status"',
      'id="field-notes"',
      'id="observer"',
      'id="contact"',
    ];

    const positions = order.map((marker) => markup.indexOf(marker));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));

    const headerPosition = markup.indexOf('<header');
    const mainPosition = markup.indexOf('<main id="main-content">');
    const footerPosition = markup.indexOf('<footer');
    expect([headerPosition, mainPosition, footerPosition].every((position) => position >= 0)).toBe(
      true,
    );
    expect([headerPosition, mainPosition, footerPosition]).toEqual(
      [headerPosition, mainPosition, footerPosition].sort((a, b) => a - b),
    );
    expect(markup).toContain('href="https://github.com/yydshly"');
    expect(markup.match(/href="https:\/\/github\.com\/yydshly"/g)).toHaveLength(1);
    expect(markup).not.toMatch(/mailto:|<form|<input|<textarea|\/visual-lab\//);
  });

  it('renders published source-bound Observation and Field Note records instead of zero states', () => {
    const markup = renderToStaticMarkup(
      <Homepage
        content={getHomepageContent('en')}
        publicState={{
          observations: getPublicObservations(),
          fieldNotes: getPublicFieldNotes(),
        }}
      />,
    );

    expect(markup).toContain('OH-01');
    expect(markup).toContain('Desktop Girlfriend');
    expect(markup).toContain(
      'Desktop Girlfriend is a public repository record for a desktop AI companion prototype.',
    );
    expect(markup).toContain('href="/observations/desktop-girlfriend"');
    expect(markup).toContain('Desktop Girlfriend source record');
    expect(markup).toContain(
      'A source record for the owner-cleared Desktop Girlfriend README snapshot reviewed on 2026-07-27.',
    );
    expect(markup).toContain('href="/field-notes/desktop-girlfriend-source-record"');
    expect(markup).not.toContain('No public observations yet');
    expect(markup).not.toContain('No field notes published yet');
    expect(markup).not.toMatch(/PUBLIC OBSERVATIONS .* 0|\/observations"|\/visual-lab\//i);
  });
});
