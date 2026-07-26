import type { ReactElement } from 'react';

import { AboutObserver } from './AboutObserver';
import type { HomepageContent } from './content';
import { FieldNotesZeroState } from './FieldNotesZeroState';
import { HomepageFooter } from './HomepageFooter';
import { HomepageHeader } from './HomepageHeader';
import { HomepageHero } from './HomepageHero';
import { HomepageMethod } from './HomepageMethod';
import { HomepageOpticalHandoff } from './HomepageOpticalHandoff';
import { HomepageResearchCoordinates } from './HomepageResearchCoordinates';
import { PublicContact } from './PublicContact';
import { PublicObservationsZeroState } from './PublicObservationsZeroState';
import type { HomepagePublicState } from './publicState';

type HomepageProps = {
  content: HomepageContent;
  publicState: HomepagePublicState;
};

export function Homepage({ content, publicState }: HomepageProps): ReactElement {
  return (
    <>
      <HomepageHeader locale={content.locale} navigation={content.navigation} />
      <main id="main-content">
        <HomepageHero content={content.hero} locale={content.locale} />
        <HomepageOpticalHandoff />
        <HomepageResearchCoordinates
          coordinates={content.coordinates}
          proposition={content.proposition}
        />
        <HomepageMethod content={content.method} />
        <PublicObservationsZeroState
          content={content.observationsZero}
          count={publicState.publicObservationCount}
        />
        <FieldNotesZeroState
          content={content.fieldNotesZero}
          count={publicState.publicFieldNoteCount}
        />
        <AboutObserver content={content.observer} />
        <PublicContact content={content.contact} />
      </main>
      <HomepageFooter content={content.footer} />
    </>
  );
}
