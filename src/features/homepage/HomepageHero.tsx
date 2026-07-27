'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactElement } from 'react';

import { REDUCED_MOTION_MEDIA_QUERY } from '../../lib/accessibility';
import { SignalLensOpticalAssembly } from '../signal-lens/SignalLensOpticalAssembly';
import type { HomepageContent, HomepageLocale } from './content';
import {
  startHomepageSignalLensEntrance,
  type HomepageEntrancePhase,
} from './homepageSignalLensEntrance';
import styles from './HomepageHero.module.css';

type HomepageHeroProps = {
  locale: HomepageLocale;
  content: HomepageContent['hero'];
};

export const HOMEPAGE_POINTER_MEDIA_QUERY = '(min-width: 901px)';

const assemblyStateByPhase = {
  capture: {
    calibrated: false,
    showFilament: false,
    showOutputPaths: false,
    showScan: false,
    signalLensEntrance: 'capture',
  },
  refraction: {
    calibrated: false,
    showFilament: true,
    showOutputPaths: true,
    showScan: false,
    signalLensEntrance: 'refract',
  },
  calibration: {
    calibrated: true,
    showFilament: true,
    showOutputPaths: true,
    showScan: true,
    signalLensEntrance: 'calibration',
  },
  observation: {
    calibrated: true,
    showFilament: true,
    showOutputPaths: true,
    showScan: false,
    signalLensEntrance: 'complete',
  },
  complete: {
    calibrated: true,
    showFilament: true,
    showOutputPaths: true,
    showScan: false,
    signalLensEntrance: 'complete',
  },
} as const satisfies Record<
  HomepageEntrancePhase,
  {
    calibrated: boolean;
    showFilament: boolean;
    showOutputPaths: boolean;
    showScan: boolean;
    signalLensEntrance: string;
  }
>;

export function HomepageHero({ locale, content }: HomepageHeroProps): ReactElement {
  const [entrancePhase, setEntrancePhase] = useState<HomepageEntrancePhase>('capture');
  const [reducedMotion, setReducedMotion] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const assemblyState = assemblyStateByPhase[entrancePhase];
  const pointerFeedbackEnabled =
    !reducedMotion &&
    (entrancePhase === 'calibration' ||
      entrancePhase === 'observation' ||
      entrancePhase === 'complete');

  useEffect(() => {
    const motionPreference = window.matchMedia(REDUCED_MOTION_MEDIA_QUERY);
    let entrance: ReturnType<typeof startHomepageSignalLensEntrance> | undefined;

    const syncMotionPreference = () => {
      entrance?.dispose();
      setReducedMotion(motionPreference.matches);

      if (motionPreference.matches) {
        setEntrancePhase('complete');
        return;
      }

      setEntrancePhase('capture');
      entrance = startHomepageSignalLensEntrance({ onPhaseChange: setEntrancePhase });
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
    if (!pointerFeedbackEnabled && heroRef.current) {
      heroRef.current.style.setProperty('--homepage-plate-x', '0px');
      heroRef.current.style.setProperty('--homepage-plate-y', '0px');
      heroRef.current.style.setProperty('--homepage-near-x', '0px');
      heroRef.current.style.setProperty('--homepage-near-y', '0px');
    }
  }, [pointerFeedbackEnabled]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (
      !pointerFeedbackEnabled ||
      window.matchMedia(REDUCED_MOTION_MEDIA_QUERY).matches ||
      !window.matchMedia(HOMEPAGE_POINTER_MEDIA_QUERY).matches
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

    event.currentTarget.style.setProperty('--homepage-plate-x', `${Math.round(normalizedX * 6)}px`);
    event.currentTarget.style.setProperty('--homepage-plate-y', `${Math.round(normalizedY * 6)}px`);
    event.currentTarget.style.setProperty('--homepage-near-x', `${Math.round(normalizedX * 10)}px`);
    event.currentTarget.style.setProperty('--homepage-near-y', `${Math.round(normalizedY * 10)}px`);
  };

  return (
    <section
      ref={heroRef}
      aria-labelledby="homepage-hero-heading"
      className={styles.hero}
      data-homepage-entrance={entrancePhase}
      data-homepage-hero
      lang={locale === 'zh' ? 'zh-CN' : 'en'}
      onPointerMove={handlePointerMove}
    >
      <p className={styles.mobileEyebrow} data-homepage-hero-eyebrow>
        {content.eyebrow}
      </p>
      <div className={styles.copy}>
        <p className={styles.desktopEyebrow}>{content.eyebrow}</p>
        <h1 id="homepage-hero-heading">{content.headline}</h1>
        <p className={styles.subtitle}>{content.subtitle}</p>
        <div aria-label={content.eyebrow} className={styles.actions}>
          <a className={`${styles.primaryAction} focus-ring`} href={content.primaryAction.href}>
            {content.primaryAction.label}
          </a>
          <a className={`${styles.secondaryAction} focus-ring`} href={content.secondaryAction.href}>
            {content.secondaryAction.label}
          </a>
        </div>
      </div>
      <figure
        aria-describedby="homepage-signal-lens-description"
        className={styles.instrumentStage}
        data-signal-lens-entrance={assemblyState.signalLensEntrance}
      >
        <SignalLensOpticalAssembly
          calibrated={assemblyState.calibrated}
          composition="hero"
          showDiagnostics={false}
          showFilament
          showOutputPaths
          showScan={!reducedMotion && assemblyState.showScan}
        />
        <figcaption id="homepage-signal-lens-description">{content.figureDescription}</figcaption>
      </figure>
    </section>
  );
}
