import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  getHomepageEntrancePhase,
  startHomepageSignalLensEntrance,
} from '../../src/features/homepage/homepageSignalLensEntrance';

describe('Homepage Signal Lens entrance timeline', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('advances through the approved public milestones and stays complete', () => {
    expect(getHomepageEntrancePhase(0)).toBe('capture');
    expect(getHomepageEntrancePhase(449)).toBe('capture');
    expect(getHomepageEntrancePhase(450)).toBe('refraction');
    expect(getHomepageEntrancePhase(1_100)).toBe('calibration');
    expect(getHomepageEntrancePhase(1_700)).toBe('observation');
    expect(getHomepageEntrancePhase(2_400)).toBe('complete');
    expect(getHomepageEntrancePhase(30_000)).toBe('complete');
  });

  it('uses a finite one-shot schedule and catches up after visibility resumes', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-26T00:00:00Z'));
    const phases: string[] = [];
    const entrance = startHomepageSignalLensEntrance({
      onPhaseChange: (phase) => phases.push(phase),
    });

    vi.advanceTimersByTime(2_400);

    expect(phases).toEqual(['capture', 'refraction', 'calibration', 'observation', 'complete']);
    expect(vi.getTimerCount()).toBe(0);

    vi.setSystemTime(new Date('2026-07-26T00:01:00Z'));
    entrance.refresh();

    expect(phases.at(-1)).toBe('complete');
    entrance.dispose();
    expect(vi.getTimerCount()).toBe(0);
  });
});
