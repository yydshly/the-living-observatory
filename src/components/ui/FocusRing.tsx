import type { ReactNode } from 'react';

import { FOCUS_RING_CLASS_NAME } from '../../lib/accessibility';

type FocusRingProps = {
  children: ReactNode;
};

export function FocusRing({ children }: FocusRingProps) {
  return <span className={FOCUS_RING_CLASS_NAME}>{children}</span>;
}
