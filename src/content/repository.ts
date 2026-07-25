import type { ContentRegistry, Observation } from './schema';
import { validateContentRegistry } from './validation';

export function createContentRepository(registry: ContentRegistry) {
  const validated = validateContentRegistry(registry).registry;

  return {
    getPublishableObservations(): Observation[] {
      return validated.observations.filter(
        (observation): observation is Observation =>
          observation.readiness === 'ready' && observation.publicationStatus === 'published',
      );
    },
  };
}
