import { ResearchSection } from '../../components/ui/ResearchSection';

import { observationNarrative } from './content';

export function ObservationNarrative() {
  return (
    <>
      {observationNarrative.map((section) => (
        <ResearchSection key={section.stage} stage={section.stage} title={section.label}>
          <p>
            <strong>Claim type:</strong> {section.claimType}
          </p>
          <p>
            <strong>Evidence / boundary:</strong> {section.evidenceBoundary}
          </p>
          <p>{section.narrative}</p>
          <p>Internal-only draft; owner review remains required.</p>
        </ResearchSection>
      ))}
    </>
  );
}
