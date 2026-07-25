'use client';

import { useState } from 'react';

import { SignalLensInstrument } from './SignalLensInstrument';
import styles from './SignalLensHero.module.css';

const signalLensHeroCopy = {
  en: {
    eyebrow: 'THE LIVING OBSERVATORY · ENTRY SIGNAL',
    headline: 'Observe where intelligence meets everyday life.',
    subtitle:
      'I build to understand how AI changes presence, perception, expression, and agency. Public observations appear only when their evidence is ready.',
    primaryAction: 'Enter the Observatory',
    secondaryAction: 'Read the Method',
  },
  zh: {
    eyebrow: 'THE LIVING OBSERVATORY · 入口信号',
    headline: '观察智能与日常生活相遇的地方。',
    subtitle: '我通过构建来理解 AI 如何改变在场、感知、表达与行动。只有证据完备的观察才会公开。',
    primaryAction: '进入观测站',
    secondaryAction: '了解观察方法',
  },
} as const;

type SignalLensLocale = keyof typeof signalLensHeroCopy;

export function SignalLensHeroCopy({ locale }: { locale: SignalLensLocale }) {
  const copy = signalLensHeroCopy[locale];

  return (
    <div className={styles.copy} data-signal-lens-copy lang={locale === 'zh' ? 'zh-CN' : 'en'}>
      <p className={styles.eyebrow}>{copy.eyebrow}</p>
      <h1>{copy.headline}</h1>
      <p className={styles.subtitle}>{copy.subtitle}</p>
      <div className={styles.actions} aria-label={copy.eyebrow}>
        <button className={styles.primaryAction} type="button">
          {copy.primaryAction}
        </button>
        <button className={styles.secondaryAction} type="button">
          {copy.secondaryAction}
        </button>
      </div>
    </div>
  );
}

export function SignalLensHero() {
  const [locale, setLocale] = useState<SignalLensLocale>('en');

  return (
    <section className={styles.hero} data-signal-lens-hero>
      <header className={styles.header}>
        <a
          aria-label="THE LIVING OBSERVATORY"
          className={styles.wordmark}
          data-signal-lens-wordmark
          href="/visual-lab/signal-lens"
        >
          <span aria-hidden="true">THE LIVING OBSERVATORY</span>
        </a>
        <div className={styles.headerControls}>
          <div className={styles.languagePreview} data-signal-lens-language-preview>
            <button
              aria-controls="signal-lens-copy"
              aria-label="EN"
              aria-pressed={locale === 'en'}
              className={styles.languageButton}
              onClick={() => setLocale('en')}
              type="button"
            >
              EN
            </button>
            <button
              aria-controls="signal-lens-copy"
              aria-label="中文"
              aria-pressed={locale === 'zh'}
              className={styles.languageButton}
              onClick={() => setLocale('zh')}
              type="button"
            >
              中文
            </button>
          </div>
          <button aria-label="Menu" className={styles.menuButton} type="button">
            <span aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className={styles.instrumentStage}>
        <SignalLensInstrument composition="hero" />
      </div>
      <div id="signal-lens-copy">
        <SignalLensHeroCopy locale={locale} />
      </div>
    </section>
  );
}
