import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getHomepageContent } from '../../src/features/homepage/content';
import {
  HomepageHero,
  HOMEPAGE_POINTER_MEDIA_QUERY,
} from '../../src/features/homepage/HomepageHero';

describe('Homepage hero', () => {
  it('reserves pointer-depth feedback for the desktop composition after the 900px breakpoint', () => {
    expect(HOMEPAGE_POINTER_MEDIA_QUERY).toBe('(min-width: 901px)');
  });

  it('renders approved copy, actions, and one figure description before client effects run', () => {
    const markup = renderToStaticMarkup(
      <HomepageHero locale="en" content={getHomepageContent('en').hero} />,
    );

    expect(markup).toContain('href="#method"');
    expect(markup).toContain('href="#observer"');
    expect(markup).toContain(getHomepageContent('en').hero.headline);
    expect(markup).toContain(getHomepageContent('en').hero.figureDescription);
    expect(markup.match(/<h1/g)).toHaveLength(1);
    expect(markup.match(/<figcaption/g)).toHaveLength(1);
    expect(markup).not.toMatch(/PLATE [A-D]|Y-18|X\+42|R\.04|0 \/ 0|SIGNAL SLIT|YOKE \/ 01/);
    expect(markup).not.toMatch(/ENTRY SIGNAL|Enter the Observatory|PUBLIC OBSERVATIONS/);
  });
});
