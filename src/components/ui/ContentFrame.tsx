import { useId, type ReactNode } from 'react';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

type ContentFrameProps = {
  title: string;
  children: ReactNode;
  headingLevel?: HeadingLevel;
};

export function ContentFrame({ title, children, headingLevel = 'h2' }: ContentFrameProps) {
  const headingId = useId();
  const Heading = headingLevel;

  return (
    <section aria-labelledby={headingId} className="surface-reading">
      <Heading id={headingId} className="font-display">
        {title}
      </Heading>
      {children}
    </section>
  );
}
