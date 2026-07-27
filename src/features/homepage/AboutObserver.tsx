import type { ReactElement } from 'react';

import type { HomepageContent } from './content';
import styles from './Homepage.module.css';

type AboutObserverProps = {
  content: HomepageContent['observer'];
};

export function AboutObserver({ content }: AboutObserverProps): ReactElement {
  return (
    <section aria-labelledby="homepage-observer-heading" className={styles.about} id="observer">
      <div className={styles.sectionContent}>
        <p className={styles.supportingLabel}>{content.supportingLabel}</p>
        <h2 id="homepage-observer-heading">{content.heading}</h2>
        <p className={styles.body}>{content.body}</p>
      </div>
    </section>
  );
}
