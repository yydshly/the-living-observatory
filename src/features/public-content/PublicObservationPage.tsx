import type { ReactElement } from 'react';

import type { Observation } from '../../content/schema';
import styles from './PublicContent.module.css';

const observationSections: ReadonlyArray<{
  key: keyof Observation['sections'];
  label: string;
}> = [
  { key: 'signal', label: 'Signal' },
  { key: 'question', label: 'Question' },
  { key: 'hypothesis', label: 'Hypothesis' },
  { key: 'experiment', label: 'Experiment' },
  { key: 'experience', label: 'Experience' },
  { key: 'discovery', label: 'Discovery' },
  { key: 'nextUnknown', label: 'Next Unknown' },
];

type PublicObservationPageProps = {
  observation: Observation;
};

export function PublicObservationPage({ observation }: PublicObservationPageProps): ReactElement {
  const sourceRecordId = `${observation.slug}-source-record`;

  return (
    <article
      aria-labelledby={`${observation.slug}-title`}
      className={styles.surface}
      data-route-shell="public-observation"
    >
      <header className={styles.header}>
        <p className={styles.eyebrow}>Observation · {observation.missionId}</p>
        <h1 id={`${observation.slug}-title`}>{observation.projectName.en}</h1>
        <p>{observation.projectDescription.en}</p>
      </header>

      <section aria-label="Source record" className={styles.sourceRecord}>
        <h2 id={sourceRecordId}>Source record</h2>
        <dl className={styles.metadata}>
          <div>
            <dt>Published</dt>
            <dd>{observation.publicationDate}</dd>
          </div>
          <div>
            <dt>Reading time</dt>
            <dd>{observation.readingTimeMinutes} minutes</dd>
          </div>
          <div>
            <dt>Evidence boundary</dt>
            <dd>Repository documentation; not independent runtime verification.</dd>
          </div>
        </dl>
        <ul className={styles.sourceLinks} data-observation-source-links="true">
          {observation.externalLinks.map((source) => (
            <li data-observation-source-link="true" key={source.url}>
              <a
                aria-label={`View source: ${source.label.en} (opens external source in a new tab)`}
                href={source.url}
                rel="noreferrer"
                target="_blank"
              >
                View source: {source.label.en}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby={`${observation.slug}-english`}
        className={styles.languageBlock}
        lang="en"
      >
        <h2 id={`${observation.slug}-english`}>English record</h2>
        {observationSections.map(({ key, label }) => (
          <section data-observation-section={key} key={key}>
            <h3>{label}</h3>
            <p>{observation.sections[key].en}</p>
          </section>
        ))}
      </section>

      <section
        aria-labelledby={`${observation.slug}-chinese`}
        className={styles.languageBlock}
        lang="zh-CN"
      >
        <h2 id={`${observation.slug}-chinese`}>中文记录</h2>
        {observationSections.map(({ key, label }) => (
          <section data-observation-section={key} key={key}>
            <h3>{label}</h3>
            <p>{observation.sections[key].zh}</p>
          </section>
        ))}
      </section>
    </article>
  );
}
