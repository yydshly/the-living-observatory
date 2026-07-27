export const homepageEntranceMilestones = [
  [0, 'capture'],
  [450, 'refraction'],
  [1_100, 'calibration'],
  [1_700, 'observation'],
  [2_400, 'complete'],
] as const;

export type HomepageEntrancePhase = (typeof homepageEntranceMilestones)[number][1];

export function getHomepageEntrancePhase(elapsedMilliseconds: number): HomepageEntrancePhase {
  let phase: HomepageEntrancePhase = 'capture';

  for (const [milestone, candidate] of homepageEntranceMilestones) {
    if (elapsedMilliseconds < milestone) {
      break;
    }

    phase = candidate;
  }

  return phase;
}

type HomepageSignalLensEntranceOptions = {
  onPhaseChange: (phase: HomepageEntrancePhase) => void;
  now?: () => number;
};

export function startHomepageSignalLensEntrance({
  onPhaseChange,
  now = Date.now,
}: HomepageSignalLensEntranceOptions) {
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
    const phase = getHomepageEntrancePhase(elapsedMilliseconds);
    onPhaseChange(phase);

    const nextMilestone = homepageEntranceMilestones.find(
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
