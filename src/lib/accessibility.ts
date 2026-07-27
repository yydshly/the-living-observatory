export const MINIMUM_INTERACTIVE_TARGET_SIZE = 44;
export const FOCUS_RING_CLASS_NAME = 'focus-ring';
export const REDUCED_MOTION_MEDIA_QUERY = '(prefers-reduced-motion: reduce)';

export type MotionPreference = Pick<MediaQueryList, 'matches'> | undefined;

export const respectsReducedMotion = (preference: MotionPreference): boolean =>
  preference?.matches ?? false;
