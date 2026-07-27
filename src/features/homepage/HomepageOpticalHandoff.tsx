import type { ReactElement } from 'react';

import {
  signalLensOpticalContract,
  SignalLensHandoffPaths,
} from '../signal-lens/SignalLensCoordinateGeometry';
import styles from './HomepageResearchCoordinates.module.css';

export function HomepageOpticalHandoff(): ReactElement {
  return (
    <div aria-hidden="true" className={styles.handoff} data-homepage-optical-handoff>
      {(['desktop', 'medium', 'mobile'] as const).map((layout) => (
        <svg
          className={styles.handoffDiagram}
          data-homepage-coordinate-layout={layout}
          key={layout}
          preserveAspectRatio="none"
          viewBox={signalLensOpticalContract[layout].heroViewBox}
        >
          <SignalLensHandoffPaths layout={layout} />
        </svg>
      ))}
    </div>
  );
}
