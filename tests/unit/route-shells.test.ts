import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import RootPage from '../../app/page';
import LocaleHomePage, {
  generateStaticParams as generateHomeStaticParams,
} from '../../app/[locale]/page';
import IndexPage, {
  generateStaticParams as generateIndexStaticParams,
} from '../../app/[locale]/index/page';
import NotFound from '../../app/not-found';

describe('baseline route shells', () => {
  it('redirects the root route to the English document shell', () => {
    try {
      RootPage();
    } catch (error) {
      expect(error).toMatchObject({ digest: 'NEXT_REDIRECT;replace;/en;307;' });
      return;
    }

    throw new Error('Expected the root route to redirect.');
  });

  it('declares both locale variants for every statically exported locale route', () => {
    expect(generateHomeStaticParams()).toEqual([{ locale: 'en' }, { locale: 'zh' }]);
    expect(generateIndexStaticParams()).toEqual([{ locale: 'en' }, { locale: 'zh' }]);
  });

  it.each([
    ['en', 'locale-home'],
    ['zh', 'locale-home'],
  ])('renders the expected minimal document shell for /%s', (locale, shell) => {
    const markup = renderToStaticMarkup(
      createElement(LocaleHomePage, { params: Promise.resolve({ locale }) }),
    );

    expect(markup).toContain(`data-route-shell="${shell}"`);
  });

  it('renders the expected minimal document shell for /en/index', () => {
    const markup = renderToStaticMarkup(createElement(IndexPage));

    expect(markup).toContain('data-route-shell="locale-index"');
  });

  it('renders the custom not-found state for an unknown route', () => {
    const markup = renderToStaticMarkup(createElement(NotFound));

    expect(markup).toContain('data-route-state="not-found"');
  });
});
