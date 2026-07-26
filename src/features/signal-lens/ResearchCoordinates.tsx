import styles from './ResearchCoordinates.module.css';
import {
  SignalLensMethodPaths,
  SignalLensRectangularSlit,
  signalLensOpticalContract,
  signalLensResearchCoordinates,
} from './SignalLensCoordinateGeometry';

export function ResearchCoordinates() {
  return (
    <section
      aria-labelledby="signal-lens-method-title"
      className={styles.section}
      data-signal-lens-research-coordinates
      id="signal-lens-method"
    >
      <div aria-hidden="true" className={styles.transition}>
        {(['desktop', 'medium', 'mobile'] as const).map((layout) => (
          <svg
            className={styles.transitionDiagram}
            data-signal-lens-coordinate-layout={layout}
            data-signal-lens-coordinate-transition
            data-signal-lens-layout="columns mobile-axis"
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
                    data-signal-lens-mobile-coordinate-connection="true"
                    d={`M 378 ${84 + index * 40} H 20`}
                    key={`mobile-${coordinate.id}`}
                  />
                ))}
              </>
            ) : (
              <path
                d={`M 0 300 H ${layout === 'desktop' ? 1120 : 880}`}
                data-signal-lens-coordinate-axis
              />
            )}
          </svg>
        ))}
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>METHOD / 01</p>
        <h2 id="signal-lens-method-title">Living with Intelligence</h2>
        <p className={styles.method}>Build to Understand</p>
        <p className={styles.description}>
          Notice a signal → frame a human question → build an experiment → publish only supported
          observations.
        </p>

        <ul aria-label="Research coordinates" className={styles.coordinates}>
          {signalLensResearchCoordinates.map((coordinate, index) => (
            <li
              data-signal-lens-research-coordinate
              data-signal-lens-research-coordinate-id={coordinate.id}
              key={coordinate.id}
            >
              <span aria-hidden="true">0{index + 1}</span>
              {coordinate.label}
            </li>
          ))}
        </ul>

        <p className={styles.publicStatus} role="status">
          Public observations: 0 · Research remains internal until evidence and publication review
          are complete.
        </p>
      </div>
    </section>
  );
}
