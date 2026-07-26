import styles from './ResearchCoordinates.module.css';
import {
  SignalLensRectangularSlit,
  SignalLensRefractedPaths,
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
        <svg
          className={styles.transitionDiagram}
          data-signal-lens-layout="columns mobile-axis"
          data-signal-lens-coordinate-transition
          preserveAspectRatio="none"
          viewBox="0 0 1120 320"
        >
          <SignalLensRectangularSlit location="method" />
          <path d="M 509 32 H 611" data-signal-lens-transition-slit-edge />
          <SignalLensRefractedPaths location="method" />
          <path d="M 72 300 H 1048" data-signal-lens-coordinate-axis />
          {signalLensResearchCoordinates.map((coordinate, index) => (
            <path
              data-signal-lens-coordinate-id={coordinate.id}
              data-signal-lens-mobile-convergence-path="true"
              d={
                [
                  'M 172 0 H 560 V 104',
                  'M 424 0 H 560 V 104',
                  'M 696 0 H 560 V 104',
                  'M 948 0 H 560 V 104',
                ][index]
              }
              key={`converge-${coordinate.id}`}
            />
          ))}
          <path d="M 559 0 H 561 V 300 H 559" data-signal-lens-mobile-observation-axis />
          {signalLensResearchCoordinates.map((coordinate, index) => (
            <path
              data-signal-lens-coordinate-id={coordinate.id}
              data-signal-lens-mobile-coordinate-connection="true"
              d={`M 560 ${112 + index * 42} H ${172 + index * 252}`}
              key={`mobile-${coordinate.id}`}
            />
          ))}
        </svg>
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
            <li data-signal-lens-research-coordinate key={coordinate.id}>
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
