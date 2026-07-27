import { contentRegistry } from './examples';
import type {
  ContentRecord,
  ContentRegistry,
  FieldNote,
  Observation,
  PendingObservation,
} from './schema';
import { validateContentRegistry } from './validation';

export type InternalAccessState = 'ready' | 'pending' | 'draft';

export type InternalObservation = {
  record: ContentRecord;
  state: InternalAccessState;
};

export function deriveInternalAccessState(record: ContentRecord): InternalAccessState {
  if (record.readiness === 'pending') {
    return 'pending';
  }

  return record.publicationStatus === 'published' ? 'ready' : 'draft';
}

export function isPublicObservation(record: ContentRecord): record is Observation {
  return record.readiness === 'ready' && record.publicationStatus === 'published';
}

export function createContentAccess(registry: ContentRegistry) {
  const validated = validateContentRegistry(registry).registry;
  const internalObservations = validated.observations.map((record) => ({
    record,
    state: deriveInternalAccessState(record),
  }));
  const publicObservations = validated.observations.filter(isPublicObservation);
  const publicObservationIds = new Set(publicObservations.map(({ missionId }) => missionId));
  const publicFieldNotes = validated.fieldNotes.filter(
    (note) =>
      note.publicationStatus === 'published' &&
      note.relatedObservationIds.every((id) => publicObservationIds.has(id)),
  );

  return {
    getPublicObservations(): Observation[] {
      return publicObservations;
    },
    getPublicObservationBySlug(slug: string): Observation | undefined {
      return publicObservations.find((record) => record.slug === slug);
    },
    getPublicFieldNotes(): FieldNote[] {
      return publicFieldNotes;
    },
    getPublicFieldNoteBySlug(slug: string): FieldNote | undefined {
      return publicFieldNotes.find((note) => note.slug === slug);
    },
    getInternalObservations(): InternalObservation[] {
      return internalObservations;
    },
    getInternalObservationBySlug(slug: string): InternalObservation | undefined {
      return internalObservations.find(({ record }) => record.slug === slug);
    },
  };
}

export function getPublicObservations(): Observation[] {
  return createContentAccess(contentRegistry).getPublicObservations();
}

export function getPublicObservationBySlug(slug: string): Observation | undefined {
  return createContentAccess(contentRegistry).getPublicObservationBySlug(slug);
}

export function getPublicFieldNotes(): FieldNote[] {
  return createContentAccess(contentRegistry).getPublicFieldNotes();
}

export function getPublicFieldNoteBySlug(slug: string): FieldNote | undefined {
  return createContentAccess(contentRegistry).getPublicFieldNoteBySlug(slug);
}

export function getInternalObservations(): InternalObservation[] {
  return createContentAccess(contentRegistry).getInternalObservations();
}

export function getInternalObservationBySlug(slug: string): InternalObservation | undefined {
  return createContentAccess(contentRegistry).getInternalObservationBySlug(slug);
}

export function isPendingObservation(record: ContentRecord): record is PendingObservation {
  return record.readiness === 'pending';
}
