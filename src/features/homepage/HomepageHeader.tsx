import type { ReactElement } from 'react';

import { FocusRing } from '../../components/ui/FocusRing';
import { SkipLinks } from '../../components/ui/SkipLinks';
import type { HomepageContent, HomepageLocale } from './content';
import styles from './HomepageHero.module.css';

type HomepageHeaderProps = {
  locale: HomepageLocale;
  navigation: HomepageContent['navigation'];
};

export function HomepageHeader({ locale, navigation }: HomepageHeaderProps): ReactElement {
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
          <a aria-label="THE LIVING OBSERVATORY" className={styles.wordmark} href={`/${locale}`}>
            THE LIVING OBSERVATORY
          </a>
        </FocusRing>
        <nav aria-label={labels.primaryNavigation} className={styles.primaryNavigation}>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <FocusRing>
                  <a href={item.href}>{item.label}</a>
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
                  <a aria-current={locale === option ? 'page' : undefined} href={`/${option}`}>
                    {option === 'en' ? 'EN' : '中文'}
                  </a>
                </FocusRing>
              </li>
            ))}
          </ul>
        </nav>
        <details className={styles.mobileMenu}>
          <summary aria-label={labels.menuAriaLabel}>{labels.menu}</summary>
          <nav aria-label={labels.primaryNavigation}>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <FocusRing>
                    <a href={item.href}>{item.label}</a>
                  </FocusRing>
                </li>
              ))}
            </ul>
            <ul aria-label={labels.languageNavigation} data-testid="homepage-mobile-locale-links">
              {(['en', 'zh'] as const).map((option) => (
                <li key={option}>
                  <FocusRing>
                    <a aria-current={locale === option ? 'page' : undefined} href={`/${option}`}>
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
