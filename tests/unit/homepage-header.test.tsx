import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getHomepageContent } from '../../src/features/homepage/content';
import { getHomepageLocaleHref, HomepageHeader } from '../../src/features/homepage/HomepageHeader';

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
    ['en', '#method', '/zh#method'],
    ['zh', '#status', '/en#status'],
    ['en', '#field-notes', '/zh#field-notes'],
    ['zh', '#observer', '/en#observer'],
    ['en', '#contact', '/zh#contact'],
  ] as const)('preserves approved public hashes when switching from /%s', (locale, hash, href) => {
    const targetLocale = locale === 'en' ? 'zh' : 'en';

    expect(getHomepageLocaleHref(targetLocale, hash)).toBe(href);
  });

  it.each(['#unknown', '#method?unsafe', '#method#unsafe', '#<script>', 'method'] as const)(
    'falls back to the locale route for an unsafe or unknown hash %s',
    (hash) => {
      expect(getHomepageLocaleHref('zh', hash)).toBe('/zh');
    },
  );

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
