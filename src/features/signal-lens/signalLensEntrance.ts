export const signalLensEntranceMilestones = [
  [0, 'capture'],
  [1_000, 'filament'],
  [2_000, 'refract'],
  [3_000, 'copy'],
  [4_000, 'method'],
  [5_000, 'actions'],
  [6_000, 'coordinates'],
  [7_000, 'scan'],
  [8_000, 'pointer'],
  [9_000, 'focus'],
  [10_000, 'idle'],
  [12_000, 'complete'],
] as const;

export type SignalLensEntrancePhase = (typeof signalLensEntranceMilestones)[number][1];

export function getSignalLensEntrancePhase(elapsedMilliseconds: number): SignalLensEntrancePhase {
  let phase: SignalLensEntrancePhase = 'capture';

  for (const [milestone, candidate] of signalLensEntranceMilestones) {
    if (elapsedMilliseconds < milestone) {
      break;
    }

    phase = candidate;
  }

  return phase;
}

export function hasSignalLensReachedPhase(
  phase: SignalLensEntrancePhase,
  milestone: SignalLensEntrancePhase,
) {
  return (
    signalLensEntranceMilestones.findIndex(([, candidate]) => candidate === phase) >=
    signalLensEntranceMilestones.findIndex(([, candidate]) => candidate === milestone)
  );
}

type SignalLensEntranceOptions = {
  onPhaseChange: (phase: SignalLensEntrancePhase) => void;
  now?: () => number;
};

export function startSignalLensEntrance({
  onPhaseChange,
  now = Date.now,
}: SignalLensEntranceOptions) {
  const startedAt = now();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let disposed = false;

  const clearScheduledPhase = () => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
  };

  const refresh = () => {
    if (disposed) {
      return;
    }

    clearScheduledPhase();

    const elapsedMilliseconds = Math.max(0, now() - startedAt);
    const phase = getSignalLensEntrancePhase(elapsedMilliseconds);
    onPhaseChange(phase);

    const nextMilestone = signalLensEntranceMilestones.find(
      ([milestone]) => milestone > elapsedMilliseconds,
    );

    if (nextMilestone) {
      timer = setTimeout(refresh, nextMilestone[0] - elapsedMilliseconds);
    }
  };

  refresh();

  return {
    dispose() {
      disposed = true;
      clearScheduledPhase();
    },
    refresh,
  };
}
