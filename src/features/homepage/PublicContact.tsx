import type { ReactElement } from 'react';

import { FocusRing } from '../../components/ui/FocusRing';
import type { HomepageContent } from './content';
import styles from './Homepage.module.css';

type PublicContactProps = {
  content: HomepageContent['contact'];
};

export function PublicContact({ content }: PublicContactProps): ReactElement {
  return (
    <section aria-labelledby="homepage-contact-heading" className={styles.contact} id="contact">
      <div className={styles.sectionContent}>
        <h2 id="homepage-contact-heading">{content.heading}</h2>
        <p className={styles.body}>{content.body}</p>
        <FocusRing>
          <a className={styles.contactLink} href={content.href}>
            {content.linkLabel}
          </a>
        </FocusRing>
      </div>
    </section>
  );
}
