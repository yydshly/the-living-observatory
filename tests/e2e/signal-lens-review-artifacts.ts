import { resolve } from 'node:path';

export const reviewArtifactsDirectory = resolve(
  process.cwd(),
  '.superpowers/sdd/2026-07-26-signal-lens-targeted-visual-revisions-plan/review-artifacts',
);

export const requiredReviewArtifactNames = [
  'signal-lens-desktop-initial.png',
  'signal-lens-desktop-4s.png',
  'signal-lens-desktop-12s.png',
  'signal-lens-desktop-scrolled.png',
  'signal-lens-medium-hero.png',
  'signal-lens-medium-scrolled.png',
  'signal-lens-mobile-hero.png',
  'signal-lens-mobile-scrolled.png',
  'signal-lens-desktop-reduced-motion.png',
  'signal-lens-mobile-reduced-motion.png',
  'signal-lens-desktop-hero-scroll.webm',
  'signal-lens-mobile-hero-scroll.webm',
] as const;
