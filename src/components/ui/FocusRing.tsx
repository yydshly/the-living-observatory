import { cloneElement, type ReactElement } from 'react';

import { FOCUS_RING_CLASS_NAME } from '../../lib/accessibility';

type FocusRingProps = {
  children: ReactElement<{ className?: string }>;
};

export function FocusRing({ children }: FocusRingProps) {
  const className = [children.props.className, FOCUS_RING_CLASS_NAME].filter(Boolean).join(' ');

  return cloneElement(children, { className });
}
