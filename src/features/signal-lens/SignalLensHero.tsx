'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';

import { SignalLensInstrument } from './SignalLensInstrument';
import { signalLensResearchCoordinates } from './SignalLensCoordinateGeometry';
import styles from './SignalLensHero.module.css';
import { startSignalLensEntrance, type SignalLensEntrancePhase } from './signalLensEntrance';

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

export function SignalLensHeroCopy({
  locale,
  onPrimaryProximityChange,
}: {
  locale: SignalLensLocale;
  onPrimaryProximityChange?: (isNear: boolean) => void;
}) {
  const copy = signalLensHeroCopy[locale];

  return (
    <div className={styles.copy} data-signal-lens-copy lang={locale === 'zh' ? 'zh-CN' : 'en'}>
      <p className={styles.eyebrow}>{copy.eyebrow}</p>
      <h1>{copy.headline}</h1>
      <p className={styles.subtitle}>{copy.subtitle}</p>
      <div className={styles.actions} aria-label={copy.eyebrow}>
        <a
          className={styles.primaryAction}
          href="#signal-lens-method"
          onBlur={() => onPrimaryProximityChange?.(false)}
          onFocus={() => onPrimaryProximityChange?.(true)}
          onPointerEnter={() => onPrimaryProximityChange?.(true)}
          onPointerLeave={() => onPrimaryProximityChange?.(false)}
        >
          {copy.primaryAction}
        </a>
        <a className={styles.secondaryAction} href="#signal-lens-method">
          {copy.secondaryAction}
        </a>
      </div>
    </div>
  );
}

export function SignalLensHero() {
  const [locale, setLocale] = useState<SignalLensLocale>('en');
  const [entrancePhase, setEntrancePhase] = useState<SignalLensEntrancePhase>('capture');
  const [isPrimaryNear, setIsPrimaryNear] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const hasPointerFeedback = entrancePhase === 'calibration' || entrancePhase === 'complete';

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let entrance: ReturnType<typeof startSignalLensEntrance> | undefined;

    const syncMotionPreference = () => {
      entrance?.dispose();

      if (motionPreference.matches) {
        setEntrancePhase('complete');
        return;
      }

      entrance = startSignalLensEntrance({ onPhaseChange: setEntrancePhase });
    };
    const refreshOnVisibilityChange = () => entrance?.refresh();

    syncMotionPreference();
    document.addEventListener('visibilitychange', refreshOnVisibilityChange);
    motionPreference.addEventListener('change', syncMotionPreference);

    return () => {
      document.removeEventListener('visibilitychange', refreshOnVisibilityChange);
      motionPreference.removeEventListener('change', syncMotionPreference);
      entrance?.dispose();
    };
  }, []);

  useEffect(() => {
    if (!hasPointerFeedback && heroRef.current) {
      heroRef.current.style.setProperty('--signal-lens-tick-x', '0px');
      heroRef.current.style.setProperty('--signal-lens-plate-x', '0px');
      heroRef.current.style.setProperty('--signal-lens-plate-y', '0px');
    }
  }, [hasPointerFeedback]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (
      !hasPointerFeedback ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(min-width: 641px)').matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const normalizedX = Math.max(
      -1,
      Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1),
    );
    const normalizedY = Math.max(
      -1,
      Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1),
    );

    event.currentTarget.style.setProperty(
      '--signal-lens-tick-x',
      `${Math.round(normalizedX * 14)}px`,
    );
    event.currentTarget.style.setProperty(
      '--signal-lens-plate-x',
      `${Math.round(normalizedX * 6)}px`,
    );
    event.currentTarget.style.setProperty(
      '--signal-lens-plate-y',
      `${Math.round(normalizedY * 6)}px`,
    );
  };

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      data-signal-lens-entrance={entrancePhase}
      data-signal-lens-hero
      data-signal-lens-primary-proximity={isPrimaryNear}
      onPointerMove={handlePointerMove}
    >
      <header className={styles.header}>
        <a
          aria-label="THE LIVING OBSERVATORY"
          className={styles.wordmark}
          data-signal-lens-wordmark
          href="/visual-lab/signal-lens"
        >
          <span aria-hidden="true" className={styles.wordmarkFull}>
            THE LIVING OBSERVATORY
          </span>
          <span
            aria-hidden="true"
            className={styles.wordmarkCompact}
            data-signal-lens-wordmark-compact
          >
            LIVING
          </span>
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
          <div aria-hidden="true" className={styles.menuButton}>
            <span aria-hidden="true" />
          </div>
        </div>
      </header>
      <div className={styles.instrumentStage}>
        <SignalLensInstrument composition="hero" phase={entrancePhase} />
      </div>
      <div aria-hidden="true" className={styles.opticalHandoff} data-signal-lens-optical-handoff>
        <svg
          className={styles.opticalHandoffDiagram}
          preserveAspectRatio="none"
          viewBox="0 0 1440 144"
        >
          <path data-signal-lens-transition-slit-edge d="M 668 20 H 772" />
          {signalLensResearchCoordinates.map((coordinate, index) => (
            <path
              data-signal-lens-coordinate-id={coordinate.id}
              data-signal-lens-handoff-path
              d={
                [
                  'M 769 0 L 172 144',
                  'M 916 0 L 424 144',
                  'M 1074 0 L 696 144',
                  'M 1220 0 L 948 144',
                ][index]
              }
              key={coordinate.id}
            />
          ))}
        </svg>
      </div>
      <div id="signal-lens-copy">
        <SignalLensHeroCopy locale={locale} onPrimaryProximityChange={setIsPrimaryNear} />
      </div>
    </section>
  );
}
