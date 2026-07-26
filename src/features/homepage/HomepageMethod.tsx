import type { ReactElement } from 'react';

import type { HomepageContent } from './content';
import styles from './HomepageMethod.module.css';

type HomepageMethodProps = {
  content: HomepageContent['method'];
};

export function HomepageMethod({ content }: HomepageMethodProps): ReactElement {
  return (
    <section
      aria-labelledby="homepage-method-heading"
      className={styles.section}
      data-homepage-method
      id="method"
    >
      <div className={styles.content}>
        <h2 id="homepage-method-heading">{content.heading}</h2>
        <ol className={styles.steps}>
          {content.steps.map((step, index) => (
            <li data-homepage-method-step key={step}>
              <span aria-hidden="true" className={styles.number}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
