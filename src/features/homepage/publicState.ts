import { getPublicFieldNotes, getPublicObservations } from '../../content/access';
import type { FieldNote, Observation } from '../../content/schema';

export type HomepagePublicState = {
  observations: Observation[];
  fieldNotes: FieldNote[];
};

export function getHomepagePublicState(): HomepagePublicState {
  return {
    observations: getPublicObservations(),
    fieldNotes: getPublicFieldNotes(),
  };
}
