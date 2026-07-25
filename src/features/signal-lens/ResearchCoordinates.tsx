import styles from './ResearchCoordinates.module.css';

const researchCoordinates = ['Presence', 'Perception', 'Expression', 'Agency'] as const;

export function ResearchCoordinates() {
  return (
    <section
      aria-labelledby="signal-lens-method-title"
      className={styles.section}
      data-signal-lens-research-coordinates
      id="signal-lens-method"
    >
      <div aria-hidden="true" className={styles.transition}>
        <span className={styles.slit} />
        <span className={styles.axis} />
        {researchCoordinates.map((coordinate) => (
          <span className={styles.trace} key={coordinate} />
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
          {researchCoordinates.map((coordinate, index) => (
            <li data-signal-lens-research-coordinate key={coordinate}>
              <span aria-hidden="true">0{index + 1}</span>
              {coordinate}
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
