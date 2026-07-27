import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getHomepageContent } from '../../src/features/homepage/content';
import { FieldNotesZeroState } from '../../src/features/homepage/FieldNotesZeroState';
import { PublicFieldNoteRecords } from '../../src/features/homepage/PublicFieldNoteRecords';
import { PublicObservationRecords } from '../../src/features/homepage/PublicObservationRecords';
import { PublicObservationsZeroState } from '../../src/features/homepage/PublicObservationsZeroState';
import { getHomepagePublicState } from '../../src/features/homepage/publicState';

describe('Homepage zero states', () => {
  it('renders the approved public-only Observation and Field Notes zero states', () => {
    const content = getHomepageContent('en');
    const observationMarkup = renderToStaticMarkup(
      <PublicObservationsZeroState content={content.observationsZero} count={0} />,
    );
    const fieldNotesMarkup = renderToStaticMarkup(
      <FieldNotesZeroState content={content.fieldNotesZero} count={0} />,
    );

    expect(observationMarkup).toContain('id="status"');
    expect(observationMarkup).toMatch(/PUBLIC OBSERVATIONS .* 0/);
    expect(observationMarkup).toContain('No public observations yet');
    expect(fieldNotesMarkup).toContain('id="field-notes"');
    expect(fieldNotesMarkup).toContain('No field notes published yet');
    expect(observationMarkup + fieldNotesMarkup).not.toMatch(
      /<article|\/observations\/|progress|release date|OH-0/i,
    );
  });

  it('renders the approved bilingual zero-state copy when public record arrays are empty', () => {
    for (const locale of ['en', 'zh'] as const) {
      const content = getHomepageContent(locale);
      const markup = renderToStaticMarkup(
        <>
          <PublicObservationRecords content={content} observations={[]} />
          <PublicFieldNoteRecords content={content} fieldNotes={[]} />
        </>,
      );

      expect(markup).toContain(content.observationsZero.heading);
      expect(markup).toContain(content.observationsZero.body);
      expect(markup).toContain(content.fieldNotesZero.sectionLabel);
      expect(markup).toContain(content.fieldNotesZero.heading);
      expect(markup).toContain(content.fieldNotesZero.body);
    }
  });

  it('rejects a nonzero public Observation count instead of rendering stale empty state', () => {
    const copy = getHomepageContent('en').observationsZero;

    expect(() =>
      renderToStaticMarkup(<PublicObservationsZeroState content={copy} count={1} />),
    ).toThrow(/requires a zero public Observation count/);
  });

  it('rejects a nonzero public Field Notes count instead of rendering stale empty state', () => {
    const copy = getHomepageContent('en').fieldNotesZero;

    expect(() => renderToStaticMarkup(<FieldNotesZeroState content={copy} count={1} />)).toThrow(
      /requires a zero public Field Notes count/,
    );
  });

  it.each(['en', 'zh'] as const)(
    'replaces only the Observation zero state with public record links for %s',
    (locale) => {
      const content = getHomepageContent(locale);
      const publicState = getHomepagePublicState();
      const observationMarkup = renderToStaticMarkup(
        <PublicObservationRecords content={content} observations={publicState.observations} />,
      );
      const fieldNotesZeroMarkup = renderToStaticMarkup(
        <PublicFieldNoteRecords content={content} fieldNotes={[]} />,
      );

      expect(observationMarkup).not.toContain('public-observations-zero-heading');
      expect(observationMarkup).toContain('/observations/ai-frontier-radar');
      expect(observationMarkup).toContain('/observations/video-capability-lab');
      expect(observationMarkup).toContain('/observations/mcp-2099-agent-console');
      expect(observationMarkup).not.toContain('voice-chamber');
      expect(fieldNotesZeroMarkup).toContain(content.fieldNotesZero.heading);
    },
  );
});
