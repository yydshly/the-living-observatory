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

  it.each([
    [
      'en',
      'Skip to main content',
      'Primary navigation',
      'Language',
      'Menu',
      'Open navigation. Current language: English',
    ],
    ['zh', '跳至主要内容', '主导航', '语言', '菜单', '打开导航。当前语言：中文'],
  ] as const)(
    'renders complete %s locale-specific navigation chrome',
    (locale, skipLabel, primaryNavigationLabel, languageLabel, menuLabel, menuAriaLabel) => {
      const markup = renderToStaticMarkup(
        <HomepageHeader locale={locale} navigation={getHomepageContent(locale).navigation} />,
      );

      expect(markup).toContain(`>${skipLabel}</a>`);
      expect(markup).toContain(`aria-label="${primaryNavigationLabel}"`);
      expect(markup).toContain(`aria-label="${languageLabel}"`);
      expect(markup).toContain(`aria-label="${menuAriaLabel}"`);
      expect(markup).toContain(`>${menuLabel}</summary>`);
    },
  );
});
