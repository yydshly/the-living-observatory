import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getHomepageContent } from '../../src/features/homepage/content';
import { HomepageMethod } from '../../src/features/homepage/HomepageMethod';

describe('Homepage method', () => {
  it('renders the approved four-step method as one labelled ordered section', () => {
    const content = getHomepageContent('en');
    const markup = renderToStaticMarkup(<HomepageMethod content={content.method} />);

    expect(markup).toContain('id="method"');
    expect(markup).toContain('<ol');
    expect(markup.match(/data-homepage-method-step=/g)).toHaveLength(4);
    expect(markup).toContain('Build to Understand');
    expect(markup).not.toMatch(/href="\/observations|progress|completion/i);
    expect(markup.match(/<h2/g)).toHaveLength(1);

    for (const step of content.method.steps) {
      expect(markup).toContain(step);
    }
  });
});
