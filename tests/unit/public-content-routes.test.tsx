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

const phase2PublicRecords = [
  {
    slug: 'ai-frontier-radar',
    title: 'AI Frontier Radar',
    sourceUrl:
      'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
  },
  {
    slug: 'video-capability-lab',
    title: 'Video Capability Lab',
    sourceUrl:
      'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
  },
  {
    slug: 'mcp-2099-agent-console',
    title: 'MCP 2099 Agent Console',
    sourceUrl:
      'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
  },
] as const;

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

  it.each(phase2PublicRecords)(
    'renders $title with the existing public Observation shell, canonical metadata, and pinned source',
    async ({ slug, title, sourceUrl }) => {
      expect(generateObservationStaticParams()).toContainEqual({ slug });
      expect(
        await generateObservationMetadata({ params: Promise.resolve({ slug }) }),
      ).toMatchObject({
        title,
        alternates: { canonical: `/observations/${slug}` },
      });
      expect(
        await generateObservationMetadata({ params: Promise.resolve({ slug }) }),
      ).not.toHaveProperty('robots');

      const page = await ObservationPage({ params: Promise.resolve({ slug }) });
      const markup = renderToStaticMarkup(createElement(page.type, page.props));

      expect(markup).toContain('data-route-shell="public-observation"');
      expect(markup).toContain(sourceUrl);
    },
  );

  it('notFounds unknown and non-public Field Note slugs', async () => {
    await expect(
      FieldNotePage({ params: Promise.resolve({ slug: 'unknown-field-note' }) }),
    ).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' });
    await expect(
      FieldNotePage({ params: Promise.resolve({ slug: 'pending-source-record' }) }),
    ).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' });
    await expect(
      ObservationPage({ params: Promise.resolve({ slug: 'voice-chamber' }) }),
    ).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' });
  });
});
