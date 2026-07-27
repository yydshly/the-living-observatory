import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import ObservationIndexPage, { metadata } from '../../app/observations/page';
import IndexPage from '../../app/[locale]/index/page';
import LocaleHomePage from '../../app/[locale]/page';
import {
  contentRegistry,
  desktopGirlfriendObservation,
  pendingObservations,
} from '../../src/content/examples';
import {
  buildObservationIndexEntries,
  resolveObservationDetailAccess,
} from '../../src/features/observation-index/view-model';

const questionsByMissionId = [
  ['OH-01', 'Can AI become a relationship that persists?', 'companionship research'],
  [
    'OH-02',
    'Can AI help us understand a world changing faster than attention?',
    'information-understanding research',
  ],
  ['OH-03', 'What changes when intelligence has a voice?', 'voice-interaction research'],
  ['OH-04', 'Can AI translate feeling into images and stories?', 'emotional-expression research'],
  ['OH-05', 'When does an assistant become an agent?', 'assistant-agency research'],
] as const;

describe('internal observation index route', () => {
  it('renders four ready source records and the sole pending registry entry', () => {
    const markup = renderToStaticMarkup(createElement(ObservationIndexPage));

    expect(metadata.robots).toBe('noindex,nofollow');
    expect(metadata.title).toBe('Internal Observation Registry');
    expect(metadata.description).toContain('Internal status-first registry');
    expect(markup).toContain('data-route-shell="internal-observation-index"');
    expect(markup).toContain('id="observation-index-content"');
    expect(markup).toContain('Ready 4');
    expect(markup).toContain('Pending 1');
    expect(markup).toContain('Draft 0');
    expect(markup).toContain('current Registry counts, not future claims');
    expect(markup).toContain('<ol');

    const entries = buildObservationIndexEntries();
    expect(entries.map((entry) => entry.missionId)).toEqual([
      'OH-01',
      'OH-02',
      'OH-04',
      'OH-05',
      'OH-03',
    ]);
    expect(entries.map((entry) => entry.slug)).toEqual([
      'desktop-girlfriend',
      'ai-frontier-radar',
      'video-capability-lab',
      'mcp-2099-agent-console',
      'voice-chamber',
    ]);
    expect(entries.map((entry) => entry.accessState)).toEqual([
      'ready',
      'ready',
      'ready',
      'ready',
      'pending',
    ]);

    for (const observation of pendingObservations) {
      expect(markup).toContain(observation.projectName);
    }

    const entryPositions = ['OH-01', 'OH-02', 'OH-04', 'OH-05', 'OH-03'].map((missionId) =>
      markup.indexOf(`>${missionId} —`),
    );
    expect(
      entryPositions.every(
        (position, index) => index === 0 || position > entryPositions[index - 1],
      ),
    ).toBe(true);

    for (const [missionId, question, direction] of questionsByMissionId) {
      expect(markup).toContain(missionId);
      expect(markup).toContain(question);
      expect(markup).toContain(direction);
    }

    expect(markup.match(/Design research framing — not verified capability/g)).toHaveLength(5);
    expect(markup.match(/Design Specification research framing only/g)).toHaveLength(5);
    expect(
      markup.match(/Pending — source material and publication approval required/g),
    ).toHaveLength(1);
    expect(markup).not.toContain('Open internal prototype');
    expect(markup).not.toContain('remains pending and is not a public project page');
    expect(markup.match(/Detail unavailable while pending/g)).toHaveLength(1);
    expect(markup).not.toMatch(/<a\b/);
    expect(markup).not.toContain('href="/observations/companion-habitat"');
    expect(markup).not.toMatch(/<(?:img|video|audio)\b/i);
    expect(markup).not.toMatch(/https?:\/\//i);
  });

  it('allows only explicitly configured pending prototype access', () => {
    expect(
      resolveObservationDetailAccess({
        accessState: 'ready',
        missionId: 'OH-01',
        slug: 'desktop-girlfriend',
      }),
    ).toEqual({ kind: 'future-observation', href: '/observations/desktop-girlfriend' });
    expect(
      resolveObservationDetailAccess({
        accessState: 'pending',
        missionId: 'OH-01',
        slug: 'companion-habitat',
      }),
    ).toEqual({ kind: 'internal-prototype', href: '/observations/companion-habitat' });
    expect(
      resolveObservationDetailAccess({
        accessState: 'pending',
        missionId: 'OH-02',
        slug: 'signal-scanner',
      }),
    ).toEqual({ kind: 'unavailable' });
    expect(
      resolveObservationDetailAccess({
        accessState: 'draft',
        missionId: 'OH-06',
        slug: 'future-observation',
      }),
    ).toEqual({
      kind: 'unavailable',
    });
    expect(
      resolveObservationDetailAccess({
        accessState: 'ready',
        missionId: 'OH-06',
        slug: 'future-observation',
      }),
    ).toEqual({ kind: 'future-observation', href: '/observations/future-observation' });
  });

  it('keeps OH-03 internal while exposing the published source records on the public Homepage', async () => {
    expect(contentRegistry.observations).toHaveLength(5);
    expect(desktopGirlfriendObservation).toMatchObject({
      missionId: 'OH-01',
      readiness: 'ready',
      publicationStatus: 'published',
    });
    expect(pendingObservations.map((observation) => observation.missionId)).toEqual(['OH-03']);
    expect(pendingObservations.every((observation) => observation.readiness === 'pending')).toBe(
      true,
    );
    expect(
      contentRegistry.assets.filter((asset) => asset.associatedObservationIds.includes('OH-01')),
    ).toMatchObject([{ publicationStatus: 'published' }]);

    const publicMarkup = renderToStaticMarkup(
      await LocaleHomePage({ params: Promise.resolve({ locale: 'en' }) }),
    );

    expect(publicMarkup).toContain('data-route-shell="locale-home"');
    expect(publicMarkup).toContain('/observations/desktop-girlfriend');
    expect(publicMarkup).toContain('/observations/ai-frontier-radar');
    expect(publicMarkup).toContain('/observations/video-capability-lab');
    expect(publicMarkup).toContain('/observations/mcp-2099-agent-console');
    expect(publicMarkup).not.toContain('/observations/companion-habitat');
    expect(publicMarkup).not.toContain('/observations/voice-chamber');

    try {
      await IndexPage({ params: Promise.resolve({ locale: 'en' }) });
    } catch (error) {
      expect(error).toMatchObject({ digest: 'NEXT_REDIRECT;replace;/en;307;' });
      return;
    }

    throw new Error('Expected the locale index route to redirect.');
  });
});
