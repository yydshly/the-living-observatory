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
  const localeLabel = locale === 'en' ? 'English' : '中文';

  return (
    <>
      <SkipLinks links={[{ href: '#main-content', label: 'Skip to main content' }]} />
      <header className={styles.header} lang={locale === 'zh' ? 'zh-CN' : 'en'}>
        <FocusRing>
          <a aria-label="THE LIVING OBSERVATORY" className={styles.wordmark} href={`/${locale}`}>
            THE LIVING OBSERVATORY
          </a>
        </FocusRing>
        <nav aria-label="Primary navigation" className={styles.primaryNavigation}>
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
        <nav aria-label="Language" className={styles.localeNavigation}>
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
          <summary aria-label={`Open navigation. Current language: ${localeLabel}`}>Menu</summary>
          <nav aria-label="Primary navigation">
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
        </details>
      </header>
    </>
  );
}
