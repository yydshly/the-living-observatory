import type { ReactElement } from 'react';

import styles from './Homepage.module.css';

type HomepageFooterProps = {
  content: string;
};

export function HomepageFooter({ content }: HomepageFooterProps): ReactElement {
  return (
    <footer className={styles.footer}>
      <p>{content}</p>
    </footer>
  );
}
