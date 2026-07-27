import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getPublicFieldNoteBySlug, getPublicObservationBySlug } from '../../src/content/access';
import { PublicFieldNotePage } from '../../src/features/public-content/PublicFieldNotePage';
import { PublicObservationPage } from '../../src/features/public-content/PublicObservationPage';

describe('public source-document pages', () => {
  it('renders the published Observation as an accessible bilingual source record', () => {
    const observation = getPublicObservationBySlug('desktop-girlfriend');

    expect(observation).toBeDefined();

    const markup = renderToStaticMarkup(<PublicObservationPage observation={observation!} />);

    expect(markup).toContain('data-route-shell="public-observation"');
    expect(markup).toContain('aria-label="Source record"');
    expect(markup).toContain('lang="en"');
    expect(markup).toContain('lang="zh-CN"');
    expect(markup).toContain('Signal');
    expect(markup).toContain('Next Unknown');
    expect(markup).toContain('View source');
    expect(markup).toContain(
      'aria-label="View source: View the reviewed README source (opens external source in a new tab)"',
    );
    expect(markup).toContain('bf0de178d258357b1aa88d3151c4bb8ebc7bb797');
    expect(
      [...markup.matchAll(/data-observation-section="([^"]+)"/g)].map((match) => match[1]),
    ).toEqual([
      'signal',
      'question',
      'hypothesis',
      'experiment',
      'experience',
      'discovery',
      'nextUnknown',
      'signal',
      'question',
      'hypothesis',
      'experiment',
      'experience',
      'discovery',
      'nextUnknown',
    ]);
    expect(markup).not.toMatch(/revenue|adoption|screenshot/i);
    expect(markup).not.toMatch(/<(?:img|video|audio)\b/i);
  });

  it('renders the published Field Note as an accessible bilingual source record', () => {
    const note = getPublicFieldNoteBySlug('desktop-girlfriend-source-record');

    expect(note).toBeDefined();

    const markup = renderToStaticMarkup(<PublicFieldNotePage note={note!} />);

    expect(markup).toContain('data-route-shell="public-field-note"');
    expect(markup).toContain('aria-label="Source record"');
    expect(markup).toContain('lang="en"');
    expect(markup).toContain('lang="zh-CN"');
    expect(markup).toContain('View source');
    expect(markup).toContain(
      'aria-label="View source: commit-pinned README (opens external source in a new tab)"',
    );
    expect(markup).toContain('bf0de178d258357b1aa88d3151c4bb8ebc7bb797');
    expect(markup).not.toMatch(/revenue|adoption|screenshot/i);
    expect(markup).not.toMatch(/<(?:img|video|audio)\b/i);
  });
});
