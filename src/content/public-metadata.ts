import { createContentAccess } from './access';
import { contentRegistry } from './examples';
import type { ContentRegistry } from './schema';

export type PublicObservationMetadata = {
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
