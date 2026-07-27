import { createContentAccess } from './access';
import { contentRegistry } from './examples';
import type { ContentRegistry } from './schema';

export type PublicObservationMetadata = {
  title: string;
  description: string;
};

export type PublicFieldNoteMetadata = {
  title: string;
  description: string;
};

export function getPublicObservationMetadata(
  slug: string,
  registry: ContentRegistry = contentRegistry,
): PublicObservationMetadata | undefined {
  const observation = createContentAccess(registry).getPublicObservationBySlug(slug);

  if (!observation) {
    return undefined;
  }

  return {
    title: observation.projectName.en,
    description: observation.projectDescription.en,
  };
}

export function getPublicFieldNoteMetadata(
  slug: string,
  registry: ContentRegistry = contentRegistry,
): PublicFieldNoteMetadata | undefined {
  const fieldNote = createContentAccess(registry).getPublicFieldNoteBySlug(slug);

  if (!fieldNote) {
    return undefined;
  }

  return {
    title: fieldNote.title.en,
    description: fieldNote.abstract.en,
  };
}
