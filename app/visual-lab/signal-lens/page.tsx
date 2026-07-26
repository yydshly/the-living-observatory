import type { Metadata } from 'next';

import { ResearchCoordinates } from '../../../src/features/signal-lens/ResearchCoordinates';
import { SignalLensHero } from '../../../src/features/signal-lens/SignalLensHero';
import styles from './SignalLensVisualLab.module.css';

export const metadata: Metadata = {
  title: 'Signal Lens Visual Lab',
  description: 'Internal review surface for the Signal Lens visual prototype.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignalLensVisualLabPage() {
  return (
    <main id="signal-lens-visual-lab-content" data-route-shell="internal-signal-lens-visual-lab">
      <div className={styles.heroTransition} data-signal-lens-hero-transition>
        <section
          aria-label="Signal Lens visual prototype"
          data-feature-mount="signal-lens-visual-lab"
        >
          <SignalLensHero />
        </section>
      </div>
      <ResearchCoordinates />
    </main>
  );
}
