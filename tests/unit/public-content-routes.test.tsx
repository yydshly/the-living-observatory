import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import FieldNotePage, {
  generateMetadata as generateFieldNoteMetadata,
  generateStaticParams as generateFieldNoteStaticParams,
} from '../../app/field-notes/[slug]/page';
import ObservationPage, {
  generateMetadata as generateObservationMetadata,
  generateStaticParams as generateObservationStaticParams,
} from '../../app/observations/[slug]/page';

describe('public content detail routes', () => {
  it('renders the published Observation with indexable canonical metadata', async () => {
    expect(generateObservationStaticParams()).toContainEqual({ slug: 'desktop-girlfriend' });
    expect(
      await generateObservationMetadata({
        params: Promise.resolve({ slug: 'desktop-girlfriend' }),
      }),
    ).toMatchObject({
      alternates: { canonical: '/observations/desktop-girlfriend' },
    });
    expect(
      await generateObservationMetadata({
        params: Promise.resolve({ slug: 'desktop-girlfriend' }),
      }),
    ).not.toHaveProperty('robots');

    const page = await ObservationPage({ params: Promise.resolve({ slug: 'desktop-girlfriend' }) });
    const markup = renderToStaticMarkup(createElement(page.type, page.props));

    expect(markup).toContain('data-route-shell="public-observation"');
  });

  it('renders the published Field Note with indexable canonical metadata', async () => {
    expect(generateFieldNoteStaticParams()).toContainEqual({
      slug: 'desktop-girlfriend-source-record',
    });
    expect(
      await generateFieldNoteMetadata({
        params: Promise.resolve({ slug: 'desktop-girlfriend-source-record' }),
      }),
    ).toMatchObject({
      alternates: { canonical: '/field-notes/desktop-girlfriend-source-record' },
    });
    expect(
      await generateFieldNoteMetadata({
        params: Promise.resolve({ slug: 'desktop-girlfriend-source-record' }),
      }),
    ).not.toHaveProperty('robots');

    const page = await FieldNotePage({
      params: Promise.resolve({ slug: 'desktop-girlfriend-source-record' }),
    });
    const markup = renderToStaticMarkup(createElement(page.type, page.props));

    expect(markup).toContain('data-route-shell="public-field-note"');
  });

  it('notFounds unknown and non-public Field Note slugs', async () => {
    await expect(
      FieldNotePage({ params: Promise.resolve({ slug: 'unknown-field-note' }) }),
    ).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' });
    await expect(
      FieldNotePage({ params: Promise.resolve({ slug: 'pending-source-record' }) }),
    ).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' });
  });
});
