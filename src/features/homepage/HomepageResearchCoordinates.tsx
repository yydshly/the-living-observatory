import type { ReactElement } from 'react';

import {
  signalLensOpticalContract,
  signalLensResearchCoordinates,
  SignalLensMethodPaths,
  SignalLensRectangularSlit,
} from '../signal-lens/SignalLensCoordinateGeometry';
import type { HomepageContent } from './content';
import styles from './HomepageResearchCoordinates.module.css';

type HomepageResearchCoordinatesProps = {
  proposition: HomepageContent['proposition'];
  coordinates: HomepageContent['coordinates'];
};

export function HomepageResearchCoordinates({
  proposition,
  coordinates,
}: HomepageResearchCoordinatesProps): ReactElement {
  return (
    <section
      aria-labelledby="homepage-research-coordinates-heading"
      className={styles.section}
      data-homepage-research-coordinates
    >
      <div aria-hidden="true" className={styles.transition}>
        {(['desktop', 'medium', 'mobile'] as const).map((layout) => (
          <svg
            className={styles.transitionDiagram}
            data-homepage-coordinate-layout={layout}
            key={layout}
            preserveAspectRatio="none"
            viewBox={signalLensOpticalContract[layout].methodViewBox}
          >
            <SignalLensRectangularSlit location="method" />
            <path d="M 509 32 H 611" data-signal-lens-transition-slit-edge />
            <SignalLensMethodPaths layout={layout} />
            {layout === 'mobile' ? (
              <>
                <path d="M 377 0 H 379 V 84 H 378" data-signal-lens-mobile-observation-axis />
                {signalLensResearchCoordinates.map((coordinate, index) => (
                  <path
                    data-signal-lens-coordinate-id={coordinate.id}
                    data-signal-lens-mobile-coordinate-connection
                    d={`M 378 ${84 + index * 40} H 20`}
                    key={coordinate.id}
                  />
                ))}
              </>
            ) : null}
          </svg>
        ))}
      </div>

      <div className={styles.content}>
        <header className={styles.proposition}>
          <h2 id="homepage-research-coordinates-heading">{proposition.heading}</h2>
          <p>{proposition.body}</p>
        </header>

        <ul aria-label={proposition.heading} className={styles.coordinates}>
          {coordinates.map((coordinate) => (
            <li
              data-homepage-coordinate
              data-signal-lens-coordinate-id={coordinate.id}
              key={coordinate.id}
            >
              <span aria-hidden="true">{coordinate.index}</span>
              <h3>{coordinate.label}</h3>
              <p>{coordinate.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
