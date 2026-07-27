import { cloneElement, type ReactElement } from 'react';

import { FOCUS_RING_CLASS_NAME } from '../../lib/accessibility';

type FocusableNativeElement = ReactElement<{
  className?: string;
  disabled?: boolean;
  href?: string;
  type?: string;
}>;

type FocusRingProps = {
  children: FocusableNativeElement;
};

const isFocusableNativeElement = (child: FocusableNativeElement): boolean => {
  if (typeof child.type !== 'string') {
    return false;
  }

  if (child.type === 'a') {
    return typeof child.props.href === 'string' && child.props.href.length > 0;
  }

  if (child.type === 'input') {
    return (child.props.type ?? 'text').toLowerCase() !== 'hidden' && !child.props.disabled;
  }

  return ['button', 'select', 'textarea'].includes(child.type) && !child.props.disabled;
};

export function FocusRing({ children }: FocusRingProps) {
  if (!isFocusableNativeElement(children)) {
    throw new Error('FocusRing requires a native focusable child.');
  }

  const className = [children.props.className, FOCUS_RING_CLASS_NAME].filter(Boolean).join(' ');

  return cloneElement(children, { className });
}
