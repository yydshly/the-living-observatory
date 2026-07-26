import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getHomepageContent } from '../../src/features/homepage/content';
import { HomepageHeader } from '../../src/features/homepage/HomepageHeader';

describe('Homepage header', () => {
  it('renders skip, locale, and in-page navigation controls as native markup', () => {
    const markup = renderToStaticMarkup(
      <HomepageHeader locale="en" navigation={getHomepageContent('en').navigation} />,
    );

    expect(markup).toContain('href="#main-content"');
    expect(markup).toContain('href="/en"');
    expect(markup).toContain('href="/zh"');
    expect(markup).toContain('<details');
    expect(markup).toContain('<summary');
    expect(markup).not.toContain('/visual-lab/signal-lens');
  });
});
