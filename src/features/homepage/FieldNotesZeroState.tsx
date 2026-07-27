import type { ReactElement } from 'react';

import type { HomepageContent } from './content';
import styles from './HomepageZeroStates.module.css';

type FieldNotesZeroStateProps = {
  content: HomepageContent['fieldNotesZero'];
  count: number;
};

export function FieldNotesZeroState({ content, count }: FieldNotesZeroStateProps): ReactElement {
  if (count !== 0) {
    throw new Error('FieldNotesZeroState requires a zero public Field Notes count.');
  }

  return (
    <section
      aria-labelledby="field-notes-zero-heading"
      className={`${styles.section} ${styles.fieldNotes}`}
      id="field-notes"
    >
      <div className={styles.content}>
        <p className={styles.sectionLabel}>{content.sectionLabel}</p>
        <h2 id="field-notes-zero-heading">{content.heading}</h2>
        <p className={styles.body}>{content.body}</p>
      </div>
    </section>
  );
}
