import { pendingObservations } from '../../content/examples';

export type ObservationIndexStatus = 'ready' | 'pending' | 'draft';

export const observationStatusLegend = [
  { readiness: 'ready', label: 'Ready' },
  { readiness: 'pending', label: 'Pending' },
  { readiness: 'draft', label: 'Draft' },
] as const satisfies ReadonlyArray<{ readiness: ObservationIndexStatus; label: string }>;

type ObservationIndexSource = {
  readiness: ObservationIndexStatus;
  missionId: string;
  slug: string;
  projectName: string;
};

type ResearchFraming = {
  coreQuestion: string;
  researchDirection: string;
};

const researchFramingByMissionId: Record<string, ResearchFraming> = {
  'OH-01': {
    coreQuestion: 'Can AI become a relationship that persists?',
    researchDirection: 'companionship research',
  },
  'OH-02': {
    coreQuestion: 'Can AI help us understand a world changing faster than attention?',
    researchDirection: 'information-understanding research',
  },
  'OH-03': {
    coreQuestion: 'What changes when intelligence has a voice?',
    researchDirection: 'voice-interaction research',
  },
  'OH-04': {
    coreQuestion: 'Can AI translate feeling into images and stories?',
    researchDirection: 'emotional-expression research',
  },
  'OH-05': {
    coreQuestion: 'When does an assistant become an agent?',
    researchDirection: 'assistant-agency research',
  },
};

const internalPrototypeRoutes = {
  'OH-01': {
    slug: 'companion-habitat',
    href: '/observations/companion-habitat',
  },
} as const;

export type ObservationDetailAccess =
  | { kind: 'future-observation'; href: string }
  | { kind: 'internal-prototype'; href: string }
  | { kind: 'unavailable' };

export function resolveObservationDetailAccess({
  readiness,
  missionId,
  slug,
}: Pick<ObservationIndexSource, 'readiness' | 'missionId' | 'slug'>): ObservationDetailAccess {
  if (readiness === 'ready') {
    return { kind: 'future-observation', href: `/observations/${slug}` };
  }

  const internalPrototype =
    internalPrototypeRoutes[missionId as keyof typeof internalPrototypeRoutes];
  if (readiness === 'pending' && internalPrototype?.slug === slug) {
    return { kind: 'internal-prototype', href: internalPrototype.href };
  }

  return { kind: 'unavailable' };
}

export type ObservationIndexEntry = ObservationIndexSource &
  ResearchFraming & {
    detailAccess: ObservationDetailAccess;
  };

export function buildObservationIndexEntries(
  observations: readonly ObservationIndexSource[] = pendingObservations,
): ObservationIndexEntry[] {
  return observations.map((observation) => {
    const researchFraming = researchFramingByMissionId[observation.missionId];

    if (!researchFraming) {
      throw new Error(`Missing approved research framing for ${observation.missionId}`);
    }

    return {
      ...observation,
      ...researchFraming,
      detailAccess: resolveObservationDetailAccess(observation),
    };
  });
}

export function countObservationStatuses(entries: readonly ObservationIndexEntry[]) {
  return observationStatusLegend.map(({ readiness, label }) => ({
    readiness,
    label,
    count: entries.filter((entry) => entry.readiness === readiness).length,
  }));
}
