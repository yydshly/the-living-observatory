import type { ReactElement } from 'react';

import type { HomepageContent } from './content';
import styles from './HomepageZeroStates.module.css';

type PublicObservationsZeroStateProps = {
  content: HomepageContent['observationsZero'];
  count: number;
};

export function PublicObservationsZeroState({
  content,
  count,
}: PublicObservationsZeroStateProps): ReactElement {
  if (count !== 0) {
    throw new Error('PublicObservationsZeroState requires a zero public Observation count.');
  }

  return (
    <section
      aria-labelledby="public-observations-zero-heading"
      className={`${styles.section} ${styles.observations}`}
      id="status"
    >
      <div className={styles.content}>
        <h2 id="public-observations-zero-heading">{content.heading}</h2>
        <p className={styles.body}>{content.body}</p>
      </div>
    </section>
  );
}
