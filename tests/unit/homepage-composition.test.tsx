import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Homepage } from '../../src/features/homepage/Homepage';
import { getHomepageContent } from '../../src/features/homepage/content';

describe('Homepage composition', () => {
  it('renders the public sections in the approved semantic order', () => {
    const markup = renderToStaticMarkup(
      <Homepage
        content={getHomepageContent('en')}
        publicState={{ publicObservationCount: 0, publicFieldNoteCount: 0 }}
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
});
