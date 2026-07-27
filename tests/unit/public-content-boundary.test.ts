import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { contentRegistry } from '../../src/content/examples';
import type {
  AssetReference,
  ContentRegistry,
  FieldNote,
  Observation,
} from '../../src/content/schema';

const localized = (value: string) => ({ en: `${value} English`, zh: `${value} 中文` });

const observation = (
  missionId: string,
  slug: string,
  publicationStatus: 'published' | 'draft' | 'unlisted',
): Observation => ({
  readiness: 'ready',
  missionId,
  slug,
  projectStatus: 'active',
  publicationStatus,
  publicationDate: '2026-07-25',
  readingTimeMinutes: 5,
  projectName: localized(`${missionId} project`),
  projectDescription: localized(`${missionId} description`),
  coreQuestion: localized(`${missionId} question`),
  sections: {
    signal: localized('Signal'),
    question: localized('Question'),
    hypothesis: localized('Hypothesis'),
    experiment: localized('Experiment'),
    experience: localized('Experience'),
    discovery: localized('Discovery'),
    nextUnknown: localized('Next unknown'),
  },
  heroAssetId: `${missionId}-hero`,
  evidenceAssetIds: [`${missionId}-evidence`],
  externalLinks: [],
  technicalTags: ['testing'],
  relatedObservationIds: [],
  relatedFieldNoteIds: [`${missionId}-note`],
  discoveryEvidenceLabels: ['creator-observation'],
});

const assetsFor = (missionId: string): AssetReference[] =>
  ['hero', 'evidence'].map((kind) => ({
    id: `${missionId}-${kind}`,
    name: `${missionId} ${kind}`,
    assetType: 'image',
    sourceType: 'first-party',
    licenseStatus: 'cleared',
    associatedObservationIds: [missionId],
    publicationStatus: 'published',
    truthType: 'real',
    altText: localized(`${missionId} ${kind}`),
    captionTranscriptState: 'not-required',
    containsSpokenContent: false,
    path: `/assets/${missionId}-${kind}.jpg`,
  }));

const noteFor = (missionId: string): FieldNote => ({
  id: `${missionId}-note`,
  slug: `${missionId.toLowerCase()}-note`,
  type: 'research-record',
  title: localized(`${missionId} note`),
  abstract: localized(`${missionId} abstract`),
  body: localized(`${missionId} body`),
  publicationDate: '2026-07-25',
  publicationStatus: 'published',
  relatedObservationIds: [missionId],
  externalSources: [],
});

const unlinkedPublishedNote = (): FieldNote => ({
  ...noteFor('OBS-PUBLIC'),
  id: 'OBS-PUBLIC-unlinked-note',
  slug: 'obs-public-unlinked-note',
  relatedObservationIds: [],
});

const fixtureRegistry = (): ContentRegistry => {
  const published = observation('OBS-PUBLIC', 'public-observation', 'published');
  const draft = observation('OBS-DRAFT', 'draft-observation', 'draft');
  const unlisted = observation('OBS-UNLISTED', 'unlisted-observation', 'unlisted');
  const pending = {
    readiness: 'pending' as const,
    missionId: 'OBS-PENDING',
    slug: 'pending-observation',
    projectName: 'Pending observation',
    localizedNarrativeAvailable: false as const,
    missingMaterials: ['Publication review'],
  };

  return {
    observations: [published, draft, unlisted, pending],
    fieldNotes: [
      noteFor(published.missionId),
      unlinkedPublishedNote(),
      noteFor(draft.missionId),
      noteFor(unlisted.missionId),
    ],
    assets: [
      ...assetsFor(published.missionId),
      ...assetsFor(draft.missionId),
      ...assetsFor(unlisted.missionId),
    ],
  };
};

describe('public and internal content boundary', () => {
  it('keeps the public-boundary reference aligned with the published registry', () => {
    const reference = readFileSync(
      new URL('../../docs/public-content-boundary.md', import.meta.url),
      'utf8',
    );

    expect(reference).toContain(
      'The current Registry has four published Observation records (OH-01, OH-02, OH-04, and OH-05), one pending Observation record (OH-03), and four public Observation URLs.',
    );
    expect(reference).toContain('The public query returns only validated ready Observations');
    expect(reference).toContain('are `noindex, nofollow`.');
  });

  it('keeps pending and unpublished-ready records out of public access while exposing derived internal states', async () => {
    const { createContentAccess } = await import('../../src/content/access');
    const access = createContentAccess(fixtureRegistry());

    expect(access.getPublicObservations().map(({ slug }) => slug)).toEqual(['public-observation']);
    expect(access.getPublicObservationBySlug('pending-observation')).toBeUndefined();
    expect(access.getPublicObservationBySlug('draft-observation')).toBeUndefined();
    expect(access.getPublicObservationBySlug('unlisted-observation')).toBeUndefined();
    expect(access.getPublicObservationBySlug('public-observation')?.missionId).toBe('OBS-PUBLIC');
    expect(
      access.getInternalObservations().map(({ record, state }) => [record.slug, state]),
    ).toEqual([
      ['public-observation', 'ready'],
      ['draft-observation', 'draft'],
      ['unlisted-observation', 'draft'],
      ['pending-observation', 'pending'],
    ]);
    expect(access.getInternalObservationBySlug('pending-observation')?.state).toBe('pending');
    expect(access.getInternalObservationBySlug('draft-observation')?.state).toBe('draft');
  });

  it('exposes published Field Notes only when every related Observation is public', async () => {
    const { createContentAccess } = await import('../../src/content/access');
    const access = createContentAccess(fixtureRegistry());

    expect(access.getPublicFieldNotes().map(({ id }) => id)).toEqual([
      'OBS-PUBLIC-note',
      'OBS-PUBLIC-unlinked-note',
    ]);
    expect(access.getPublicFieldNoteBySlug('obs-draft-note')).toBeUndefined();
    expect(access.getPublicFieldNoteBySlug('obs-unlisted-note')).toBeUndefined();
  });

  it('finds published Field Notes by slug and builds metadata from public-query results', async () => {
    const { getPublicFieldNoteBySlug } = await import('../../src/content/access');
    const { getPublicFieldNoteMetadata } = await import('../../src/content/public-metadata');

    expect(getPublicFieldNoteBySlug('desktop-girlfriend-source-record')?.id).toBe(
      'FN-01-desktop-girlfriend-source-record',
    );
    expect(getPublicFieldNoteBySlug('pending-source-record')).toBeUndefined();
    expect(getPublicFieldNoteMetadata('desktop-girlfriend-source-record')).toEqual({
      title: 'Desktop Girlfriend source record',
      description: expect.any(String),
    });
    expect(getPublicFieldNoteMetadata('obs-draft-note', fixtureRegistry())).toBeUndefined();
  });

  it('publishes the approved source records while keeping OH-03 internal', async () => {
    const { createContentAccess } = await import('../../src/content/access');
    const access = createContentAccess(contentRegistry);

    expect(access.getPublicObservations().map(({ missionId }) => missionId)).toEqual([
      'OH-01',
      'OH-02',
      'OH-04',
      'OH-05',
    ]);
    expect(access.getInternalObservations().map(({ record }) => record.missionId)).toEqual([
      'OH-01',
      'OH-02',
      'OH-04',
      'OH-05',
      'OH-03',
    ]);
  });

  it('builds observation metadata only for public-query results', async () => {
    const { getPublicObservationMetadata } = await import('../../src/content/public-metadata');
    const registry = fixtureRegistry();

    expect(getPublicObservationMetadata('pending-observation', registry)).toBeUndefined();
    expect(getPublicObservationMetadata('draft-observation', registry)).toBeUndefined();
    expect(getPublicObservationMetadata('unlisted-observation', registry)).toBeUndefined();
    expect(getPublicObservationMetadata('public-observation', registry)).toEqual({
      title: 'OBS-PUBLIC project English',
      description: 'OBS-PUBLIC description English',
    });
  });

  it('builds the sitemap from public roots and published public detail records only', async () => {
    const { buildSitemapEntries } = await import('../../app/sitemap');
    const { createContentAccess } = await import('../../src/content/access');
    const currentUrls = buildSitemapEntries().map(({ url }: { url: string }) => url);
    const fixtureAccess = createContentAccess(fixtureRegistry());
    const fixtureUrls = buildSitemapEntries(
      fixtureAccess.getPublicObservations(),
      fixtureAccess.getPublicFieldNotes(),
    ).map(({ url }: { url: string }) => url);

    expect(currentUrls).toEqual([
      '/',
      '/en',
      '/zh',
      '/observations/desktop-girlfriend',
      '/observations/ai-frontier-radar',
      '/observations/video-capability-lab',
      '/observations/mcp-2099-agent-console',
      '/field-notes/desktop-girlfriend-source-record',
    ]);
    expect(fixtureUrls).toEqual([
      '/',
      '/en',
      '/zh',
      '/observations/public-observation',
      '/field-notes/obs-public-note',
      '/field-notes/obs-public-unlinked-note',
    ]);
    expect(fixtureUrls).not.toContain('/en/index');
    expect(fixtureUrls).not.toContain('/zh/index');
    expect(fixtureUrls).not.toContain('/observations');
    expect(fixtureUrls).not.toContain('/visual-lab/signal-lens');
    expect(fixtureUrls).not.toContain('/observations/pending-observation');
    expect(fixtureUrls).not.toContain('/observations/draft-observation');
    expect(fixtureUrls).not.toContain('/observations/unlisted-observation');
    expect(fixtureUrls).not.toContain('/field-notes/obs-draft-note');
    expect(fixtureUrls).not.toContain('/field-notes/obs-unlisted-note');

    expect(currentUrls).not.toContain('/observations');
    expect(currentUrls).not.toContain('/observations/companion-habitat');
    expect(currentUrls).not.toContain('/observations/voice-chamber');
    expect(currentUrls).not.toContain('/visual-lab/signal-lens');
    expect(currentUrls).not.toContain('/en/index');
    expect(currentUrls).not.toContain('/zh/index');
  });
});
