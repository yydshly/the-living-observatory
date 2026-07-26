import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  getSignalLensEntrancePhase,
  startSignalLensEntrance,
} from '../../src/features/signal-lens/signalLensEntrance';

describe('Signal Lens entrance timeline', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps the readable first frame while the instrument is still capturing', () => {
    expect(getSignalLensEntrancePhase(0)).toBe('capture');
  });

  it('resolves discovery by six seconds, then settles without new information until completion', () => {
    expect(getSignalLensEntrancePhase(1_000)).toBe('filament');
    expect(getSignalLensEntrancePhase(2_000)).toBe('refract');
    expect(getSignalLensEntrancePhase(4_000)).toBe('method');
    expect(getSignalLensEntrancePhase(5_000)).toBe('scan');
    expect(getSignalLensEntrancePhase(5_800)).toBe('coordinates');
    expect(getSignalLensEntrancePhase(6_000)).toBe('calibration');
    expect(getSignalLensEntrancePhase(11_999)).toBe('calibration');
    expect(getSignalLensEntrancePhase(12_000)).toBe('complete');
    expect(getSignalLensEntrancePhase(50_000)).toBe('complete');
  });

  it('uses one-shot timers and catches up after a suspended tab returns', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-25T00:00:00Z'));
    const phases: string[] = [];
    const entrance = startSignalLensEntrance({
      onPhaseChange: (phase) => phases.push(phase),
    });

    vi.advanceTimersByTime(6_000);
    expect(phases).toEqual([
      'capture',
      'filament',
      'refract',
      'copy',
      'method',
      'scan',
      'coordinates',
      'calibration',
    ]);
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(6_000);
    expect(phases.at(-1)).toBe('complete');
    expect(vi.getTimerCount()).toBe(0);

    vi.setSystemTime(new Date('2026-07-25T00:00:12Z'));
    entrance.refresh();

    expect(phases.at(-1)).toBe('complete');
    entrance.dispose();
    expect(vi.getTimerCount()).toBe(0);
  });
});
