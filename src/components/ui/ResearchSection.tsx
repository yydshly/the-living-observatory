import { useId, type ReactNode } from 'react';

export type ResearchStage =
  'signal' | 'question' | 'hypothesis' | 'experiment' | 'experience' | 'discovery' | 'nextUnknown';

type ResearchSectionProps = {
  stage: ResearchStage;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function ResearchSection({ stage, title, description, children }: ResearchSectionProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} data-research-stage={stage}>
      <h2 id={headingId} className="font-display">
        {title}
      </h2>
      {description ? <p>{description}</p> : null}
      {children}
    </section>
  );
}
