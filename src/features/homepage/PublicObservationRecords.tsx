import type { ReactElement } from 'react';

import type { Observation } from '../../content/schema';
import { withSiteBasePath } from '../../lib/site-path';
import type { HomepageContent } from './content';
import { PublicObservationsZeroState } from './PublicObservationsZeroState';
import styles from './HomepageZeroStates.module.css';

type PublicObservationRecordsProps = {
  content: HomepageContent;
  observations: readonly Observation[];
};

export function PublicObservationRecords({
  content,
  observations,
}: PublicObservationRecordsProps): ReactElement {
  if (observations.length === 0) {
    return <PublicObservationsZeroState content={content.observationsZero} count={0} />;
  }

  return (
    <section
      aria-labelledby="public-observations-heading"
      className={`${styles.section} ${styles.observations}`}
      id="status"
    >
      <div className={styles.content}>
        <h2 id="public-observations-heading">{content.observations.heading}</h2>
        <ol className={styles.recordList}>
          {observations.map((record) => (
            <li className={styles.record} key={record.missionId}>
              <p className={styles.recordId}>{record.missionId}</p>
              <h3>{record.projectName[content.locale]}</h3>
              <p className={styles.body}>{record.sections.signal[content.locale]}</p>
              <a
                className={styles.recordLink}
                href={withSiteBasePath(`/observations/${record.slug}`)}
              >
                {content.observations.recordLinkLabel}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
