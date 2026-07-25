import { getInternalObservations, type InternalAccessState } from '../../content/access';

export type ObservationIndexStatus = InternalAccessState;

export const observationStatusLegend = [
  { accessState: 'ready', label: 'Ready' },
  { accessState: 'pending', label: 'Pending' },
  { accessState: 'draft', label: 'Draft' },
] as const satisfies ReadonlyArray<{ accessState: ObservationIndexStatus; label: string }>;

type ObservationIndexSource = {
  accessState: ObservationIndexStatus;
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
  accessState,
  missionId,
  slug,
}: Pick<ObservationIndexSource, 'accessState' | 'missionId' | 'slug'>): ObservationDetailAccess {
  if (accessState === 'ready') {
    return { kind: 'future-observation', href: `/observations/${slug}` };
  }

  const internalPrototype =
    internalPrototypeRoutes[missionId as keyof typeof internalPrototypeRoutes];
  if (accessState === 'pending' && internalPrototype?.slug === slug) {
    return { kind: 'internal-prototype', href: internalPrototype.href };
  }

  return { kind: 'unavailable' };
}

export type ObservationIndexEntry = ObservationIndexSource &
  ResearchFraming & {
    detailAccess: ObservationDetailAccess;
  };

export function buildObservationIndexEntries(
  observations: readonly ObservationIndexSource[] = getInternalObservations().map(
    ({ record, state }) => ({
      accessState: state,
      missionId: record.missionId,
      slug: record.slug,
      projectName:
        typeof record.projectName === 'string' ? record.projectName : record.projectName.en,
    }),
  ),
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
  return observationStatusLegend.map(({ accessState, label }) => ({
    accessState,
    label,
    count: entries.filter((entry) => entry.accessState === accessState).length,
  }));
}
