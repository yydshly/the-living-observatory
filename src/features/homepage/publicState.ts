import { getPublicFieldNotes, getPublicObservations } from '../../content/access';

export type HomepagePublicState = {
  publicObservationCount: number;
  publicFieldNoteCount: number;
};

export function getHomepagePublicState(): HomepagePublicState {
  return {
    publicObservationCount: getPublicObservations().length,
    publicFieldNoteCount: getPublicFieldNotes().length,
  };
}
