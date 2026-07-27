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
    ['en', 'en'],
    ['zh', 'zh-CN'],
  ])('renders the localized Homepage document for /%s', async (locale, language) => {
    const markup = renderToStaticMarkup(
      await LocaleHomePage({ params: Promise.resolve({ locale }) }),
    );

    expect(markup).toContain('<div data-route-shell="locale-home"');
    expect(markup).toContain(`lang="${language}"`);
    expect(markup).toContain('id="main-content"');
  });

  it.each(['en', 'zh'])('redirects /%s/index to its locale root', async (locale) => {
    try {
      await IndexPage({ params: Promise.resolve({ locale }) });
    } catch (error) {
      expect(error).toMatchObject({ digest: `NEXT_REDIRECT;replace;/${locale};307;` });
      return;
    }

    throw new Error('Expected the locale index route to redirect.');
  });

  it('renders the custom not-found state for an unknown route', () => {
    const markup = renderToStaticMarkup(createElement(NotFound));

    expect(markup).toContain('data-route-state="not-found"');
  });
});
