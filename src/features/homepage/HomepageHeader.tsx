'use client';

import { useEffect, useState, type ReactElement } from 'react';

import { FocusRing } from '../../components/ui/FocusRing';
import { SkipLinks } from '../../components/ui/SkipLinks';
import { withSiteBasePath } from '../../lib/site-path';
import type { HomepageContent, HomepageLocale } from './content';
import styles from './HomepageHero.module.css';

type HomepageHeaderProps = {
  locale: HomepageLocale;
  navigation: HomepageContent['navigation'];
};

const publicHomepageHashes = new Set([
  '#main-content',
  '#method',
  '#status',
  '#field-notes',
  '#observer',
  '#contact',
]);

export function getHomepageLocaleHref(locale: HomepageLocale, hash?: string): string {
  return withSiteBasePath(
    publicHomepageHashes.has(hash ?? '') ? `/${locale}${hash}` : `/${locale}`,
  );
}

export function HomepageHeader({ locale, navigation }: HomepageHeaderProps): ReactElement {
  const [currentHash, setCurrentHash] = useState<string>();

  useEffect(() => {
    const syncCurrentHash = () => setCurrentHash(window.location.hash);

    syncCurrentHash();
    window.addEventListener('hashchange', syncCurrentHash);

    return () => window.removeEventListener('hashchange', syncCurrentHash);
  }, []);

  const labels =
    locale === 'en'
      ? {
          skip: 'Skip to main content',
          primaryNavigation: 'Primary navigation',
          languageNavigation: 'Language',
          menu: 'Menu',
          menuAriaLabel: 'Open navigation. Current language: English',
        }
      : {
          skip: '跳至主要内容',
          primaryNavigation: '主导航',
          languageNavigation: '语言',
          menu: '菜单',
          menuAriaLabel: '打开导航。当前语言：中文',
        };

  return (
    <>
      <SkipLinks links={[{ href: '#main-content', label: labels.skip }]} />
      <header className={styles.header} lang={locale === 'zh' ? 'zh-CN' : 'en'}>
        <FocusRing>
          <a
            aria-label="THE LIVING OBSERVATORY"
            className={styles.wordmark}
            data-homepage-header-control
            href={withSiteBasePath(`/${locale}`)}
          >
            <span className={styles.wordmarkFull} data-homepage-wordmark-full>
              THE LIVING OBSERVATORY
            </span>
            <span className={styles.wordmarkCompact} data-homepage-wordmark-compact>
              LIVING
            </span>
          </a>
        </FocusRing>
        <nav aria-label={labels.primaryNavigation} className={styles.primaryNavigation}>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <FocusRing>
                  <a data-homepage-header-control href={item.href}>
                    {item.label}
                  </a>
                </FocusRing>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={labels.languageNavigation} className={styles.localeNavigation}>
          <ul>
            {(['en', 'zh'] as const).map((option) => (
              <li key={option}>
                <FocusRing>
                  <a
                    aria-current={locale === option ? 'page' : undefined}
                    data-homepage-header-control
                    href={getHomepageLocaleHref(option, currentHash)}
                  >
                    {option === 'en' ? 'EN' : '中文'}
                  </a>
                </FocusRing>
              </li>
            ))}
          </ul>
        </nav>
        <details className={styles.mobileMenu}>
          <summary aria-label={labels.menuAriaLabel} data-homepage-header-control>
            {labels.menu}
          </summary>
          <nav aria-label={labels.primaryNavigation}>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <FocusRing>
                    <a data-homepage-header-control href={item.href}>
                      {item.label}
                    </a>
                  </FocusRing>
                </li>
              ))}
            </ul>
            <ul aria-label={labels.languageNavigation} data-testid="homepage-mobile-locale-links">
              {(['en', 'zh'] as const).map((option) => (
                <li key={option}>
                  <FocusRing>
                    <a
                      aria-current={locale === option ? 'page' : undefined}
                      data-homepage-header-control
                      href={getHomepageLocaleHref(option, currentHash)}
                    >
                      {option === 'en' ? 'EN' : '中文'}
                    </a>
                  </FocusRing>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </header>
    </>
  );
}
