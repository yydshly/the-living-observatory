import type { ReactElement } from 'react';

import type { FieldNote } from '../../content/schema';
import { withSiteBasePath } from '../../lib/site-path';
import type { HomepageContent } from './content';
import { FieldNotesZeroState } from './FieldNotesZeroState';
import styles from './HomepageZeroStates.module.css';

type PublicFieldNoteRecordsProps = {
  content: HomepageContent;
  fieldNotes: readonly FieldNote[];
};

export function PublicFieldNoteRecords({
  content,
  fieldNotes,
}: PublicFieldNoteRecordsProps): ReactElement {
  if (fieldNotes.length === 0) {
    return <FieldNotesZeroState content={content.fieldNotesZero} count={0} />;
  }

  return (
    <section
      aria-labelledby="public-field-notes-heading"
      className={`${styles.section} ${styles.fieldNotes}`}
      id="field-notes"
    >
      <div className={styles.content}>
        <p className={styles.sectionLabel}>{content.fieldNotes.sectionLabel}</p>
        <h2 id="public-field-notes-heading">{content.fieldNotes.heading}</h2>
        <ol className={styles.recordList}>
          {fieldNotes.map((record) => (
            <li className={styles.record} key={record.id}>
              <p className={styles.recordId}>{record.id}</p>
              <h3>{record.title[content.locale]}</h3>
              <p className={styles.body}>{record.abstract[content.locale]}</p>
              <a
                className={styles.recordLink}
                href={withSiteBasePath(`/field-notes/${record.slug}`)}
              >
                {content.fieldNotes.recordLinkLabel}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
