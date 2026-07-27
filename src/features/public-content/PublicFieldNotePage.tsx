import type { ReactElement } from 'react';

import type { FieldNote } from '../../content/schema';
import styles from './PublicContent.module.css';

type PublicFieldNotePageProps = {
  note: FieldNote;
};

export function PublicFieldNotePage({ note }: PublicFieldNotePageProps): ReactElement {
  const sourceRecordId = `${note.slug}-source-record`;

  return (
    <article
      aria-labelledby={`${note.slug}-title`}
      className={styles.surface}
      data-route-shell="public-field-note"
    >
      <header className={styles.header}>
        <p className={styles.eyebrow}>Field Note · {note.id}</p>
        <h1 id={`${note.slug}-title`}>{note.title.en}</h1>
        <p>{note.abstract.en}</p>
      </header>

      <section aria-label="Source record" className={styles.sourceRecord}>
        <h2 id={sourceRecordId}>Source record</h2>
        <dl className={styles.metadata}>
          <div>
            <dt>Published</dt>
            <dd>{note.publicationDate}</dd>
          </div>
          <div>
            <dt>Record type</dt>
            <dd>{note.type}</dd>
          </div>
        </dl>
        {note.externalSources.map((source) => (
          <a
            aria-label="View source: commit-pinned README (opens external source in a new tab)"
            href={source}
            key={source}
            rel="noreferrer"
            target="_blank"
          >
            View source: commit-pinned README
          </a>
        ))}
      </section>

      <section aria-labelledby={`${note.slug}-english`} className={styles.languageBlock} lang="en">
        <h2 id={`${note.slug}-english`}>English record</h2>
        <p>{note.body.en}</p>
      </section>

      <section
        aria-labelledby={`${note.slug}-chinese`}
        className={styles.languageBlock}
        lang="zh-CN"
      >
        <h2 id={`${note.slug}-chinese`}>中文记录</h2>
        <p>{note.body.zh}</p>
      </section>
    </article>
  );
}
