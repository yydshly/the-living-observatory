import { describe, expect, it } from 'vitest';

import { assetRegistry, pendingAssetIntakes } from '../../src/assets/registry';
import { contentRegistry, pendingObservations } from '../../src/content/examples';
import {
  fieldNoteSchema,
  type AssetReference,
  type FieldNote,
  type Observation,
} from '../../src/content/schema';
import { createContentRepository } from '../../src/content/repository';
import { assertContentReadiness, validateContentRegistry } from '../../src/content/validation';

const missionId = 'OBS-TEST';

const localized = (value: string) => ({ en: `${value} in English`, zh: `${value} 中文` });

const validFieldNote = (): FieldNote => ({
  id: 'FN-TEST',
  slug: 'test-field-note',
  type: 'research-record',
  title: localized('Field note title'),
  abstract: localized('Field note abstract'),
  body: localized('Field note body'),
  publicationDate: '2026-07-25',
  publicationStatus: 'published',
  relatedObservationIds: [missionId],
  externalSources: [],
  technicalTags: ['testing'],
});

const validAssets = (): AssetReference[] => [
  {
    id: 'asset-hero',
    name: 'Test hero image',
    assetType: 'image',
    sourceType: 'first-party',
    licenseStatus: 'cleared',
    associatedObservationIds: [missionId],
    publicationStatus: 'published',
    truthType: 'real',
    altText: localized('Hero image'),
    captionTranscriptState: 'not-required',
    path: '/assets/test-hero.jpg',
  },
  {
    id: 'asset-evidence',
    name: 'Test evidence image',
    assetType: 'image',
    sourceType: 'first-party',
    licenseStatus: 'cleared',
    associatedObservationIds: [missionId],
    publicationStatus: 'published',
    truthType: 'real',
    altText: localized('Evidence image'),
    captionTranscriptState: 'not-required',
    path: '/assets/test-evidence.jpg',
  },
];

const validObservation = (): Observation => ({
  readiness: 'ready',
  missionId,
  slug: 'test-observation',
  projectStatus: 'active',
  publicationStatus: 'published',
  publicationDate: '2026-07-25',
  readingTimeMinutes: 5,
  projectName: localized('Test observation'),
  projectDescription: localized('Project description'),
  coreQuestion: localized('Core question'),
  sections: {
    signal: localized('Signal'),
    question: localized('Question'),
    hypothesis: localized('Hypothesis'),
    experiment: localized('Experiment'),
    experience: localized('Experience'),
    discovery: localized('Discovery'),
    nextUnknown: localized('Next unknown'),
  },
  heroAssetId: 'asset-hero',
  evidenceAssetIds: ['asset-evidence'],
  externalLinks: [],
  technicalTags: ['typescript'],
  relatedObservationIds: [],
  relatedFieldNoteIds: ['FN-TEST'],
  discoveryEvidenceLabels: ['creator-observation'],
});

const validate = (observation = validObservation(), assets = validAssets()) =>
  validateContentRegistry({ observations: [observation], fieldNotes: [validFieldNote()], assets });

describe('content readiness validation', () => {
  it('accepts a complete publishable observation', () => {
    expect(validate().errors).toEqual([]);
  });

  it.each([
    'signal',
    'question',
    'hypothesis',
    'experiment',
    'experience',
    'discovery',
    'nextUnknown',
  ])('rejects a publishable observation missing the %s section', (section) => {
    const observation = validObservation();
    delete (observation.sections as Record<string, unknown>)[section];

    expect(validate(observation).errors.join('\n')).toContain(`${missionId} sections.${section}`);
  });

  it('reports mission ID and field for an invalid status', () => {
    const observation = validObservation();
    (observation as { projectStatus: string }).projectStatus = 'unknown';

    expect(validate(observation).errors.join('\n')).toContain(`${missionId} projectStatus`);
  });

  it('throws readiness errors for an invalid publishable registry', () => {
    const observation = validObservation();
    (observation as { projectStatus: string }).projectStatus = 'unknown';

    expect(() =>
      assertContentReadiness({
        observations: [observation],
        fieldNotes: [validFieldNote()],
        assets: validAssets(),
      }),
    ).toThrow(`${missionId} projectStatus`);
  });

  it('rejects duplicate publishable slugs', () => {
    const duplicate = validObservation();
    duplicate.missionId = 'OBS-TWO';
    const result = validateContentRegistry({
      observations: [validObservation(), duplicate],
      fieldNotes: [validFieldNote()],
      assets: validAssets(),
    });

    expect(result.errors.join('\n')).toContain('OBS-TWO slug');
  });

  it('accepts a Field Note with a public URL slug', () => {
    const note = { ...validFieldNote(), id: 'FN-01' };

    expect(
      fieldNoteSchema.safeParse({ ...note, slug: 'desktop-girlfriend-source-record' }).success,
    ).toBe(true);
  });

  it('rejects duplicate Field Note slugs', () => {
    const note = { ...validFieldNote(), id: 'FN-01', slug: 'desktop-girlfriend-source-record' };
    const result = validateContentRegistry({
      observations: [],
      fieldNotes: [note, { ...note, id: 'FN-02' }],
      assets: [],
    });

    expect(result.errors).toContain('FN-02 slug duplicates FN-01');
  });

  it('rejects an invalid related content ID', () => {
    const observation = validObservation();
    observation.relatedFieldNoteIds = ['FN-MISSING'];

    expect(validate(observation).errors.join('\n')).toContain(`${missionId} relatedFieldNoteIds`);
  });

  it('rejects an unsupported asset truth type', () => {
    const assets = validAssets();
    (assets[0] as { truthType: string }).truthType = 'synthetic';

    expect(validate(validObservation(), assets).errors.join('\n')).toContain(
      `${missionId} assets.asset-hero.truthType`,
    );
  });

  it('rejects generated material claimed as evidence', () => {
    const assets = validAssets();
    assets[1].truthType = 'generated';

    expect(validate(validObservation(), assets).errors.join('\n')).toContain(
      `${missionId} evidenceAssetIds`,
    );
  });

  it('rejects missing Simplified Chinese content', () => {
    const observation = validObservation();
    observation.sections.discovery.zh = '';

    expect(validate(observation).errors.join('\n')).toContain(`${missionId} sections.discovery.zh`);
  });

  it('requires separate real hero and evidence assets', () => {
    const observation = validObservation();
    observation.heroAssetId = 'missing-hero';
    observation.evidenceAssetIds = ['missing-evidence'];

    const errors = validate(observation).errors.join('\n');
    expect(errors).toContain(`${missionId} heroAssetId`);
    expect(errors).toContain(`${missionId} evidenceAssetIds`);
  });

  it('rejects unlicensed or unpublished public assets', () => {
    const assets = validAssets();
    assets[0].licenseStatus = 'unverified';
    assets[1].publicationStatus = 'draft';

    const errors = validate(validObservation(), assets).errors.join('\n');
    expect(errors).toContain(`${missionId} assets.asset-hero.licenseStatus`);
    expect(errors).toContain(`${missionId} assets.asset-evidence.publicationStatus`);
  });

  it('rejects an associated non-evidence asset that is not ready for public use', () => {
    const assets = validAssets();
    assets.push({
      id: 'asset-extra-video',
      name: 'Additional associated video',
      assetType: 'video',
      sourceType: 'first-party',
      licenseStatus: 'unverified',
      associatedObservationIds: [missionId],
      publicationStatus: 'draft',
      truthType: 'video',
      altText: localized('Additional video'),
      containsSpokenContent: true,
      captionTranscriptState: 'missing',
      path: '/assets/test-extra-video.mp4',
    });

    const errors = validate(validObservation(), assets).errors.join('\n');
    expect(errors).toContain(`${missionId} assets.asset-extra-video.licenseStatus`);
    expect(errors).toContain(`${missionId} assets.asset-extra-video.publicationStatus`);
    expect(errors).toContain(`${missionId} assets.asset-extra-video.captionTranscriptState`);
  });

  it('applies associated-asset public-use validation to a ready draft observation', () => {
    const observation = validObservation();
    observation.publicationStatus = 'draft';
    const assets = validAssets();
    assets[0].licenseStatus = 'unverified';
    assets[1] = {
      ...assets[1],
      assetType: 'video',
      truthType: 'video',
      publicationStatus: 'draft',
      containsSpokenContent: true,
      captionTranscriptState: 'missing',
    };

    const errors = validate(observation, assets).errors.join('\n');
    expect(errors).toContain(`${missionId} assets.asset-hero.licenseStatus`);
    expect(errors).toContain(`${missionId} assets.asset-evidence.publicationStatus`);
    expect(errors).toContain(`${missionId} assets.asset-evidence.captionTranscriptState`);
  });

  it('rejects an asset associated with an unknown observation ID', () => {
    const assets = validAssets();
    assets.push({
      id: 'asset-unresolved',
      name: 'Asset with unresolved relation',
      assetType: 'image',
      sourceType: 'first-party',
      licenseStatus: 'cleared',
      associatedObservationIds: ['OBS-MISSING'],
      publicationStatus: 'published',
      truthType: 'real',
      altText: localized('Unresolved asset'),
      captionTranscriptState: 'not-required',
      path: '/assets/test-unresolved.jpg',
    });

    expect(validate(validObservation(), assets).errors.join('\n')).toContain(
      'OBS-MISSING assets.asset-unresolved.associatedObservationIds',
    );
  });

  it('requires a transcript or caption reference for spoken video', () => {
    const assets = validAssets();
    assets[1] = {
      ...assets[1],
      assetType: 'video',
      truthType: 'video',
      containsSpokenContent: true,
      captionTranscriptState: 'missing',
    };

    expect(validate(validObservation(), assets).errors.join('\n')).toContain(
      `${missionId} assets.asset-evidence.captionTranscriptState`,
    );
  });

  it('keeps pending metadata-only projects out of public repository queries', () => {
    const repository = createContentRepository(contentRegistry);

    expect(repository.getPublishableObservations()).toEqual([]);
    expect(pendingObservations).toHaveLength(5);
    expect(pendingObservations.every((observation) => observation.readiness === 'pending')).toBe(
      true,
    );
    expect(pendingObservations.every((observation) => !('sections' in observation))).toBe(true);
  });

  it('keeps Companion Habitat as a metadata-only pending intake with its required editorial inputs', () => {
    const companionHabitat = pendingObservations.find(
      (observation) => observation.missionId === 'OH-01',
    );
    const repository = createContentRepository({
      observations: pendingObservations,
      fieldNotes: [],
      assets: [],
    });

    expect(companionHabitat).toMatchObject({
      readiness: 'pending',
      slug: 'companion-habitat',
      localizedNarrativeAvailable: false,
    });
    expect(companionHabitat).not.toHaveProperty('sections');
    expect(companionHabitat).not.toHaveProperty('assets');
    expect(contentRegistry.assets).toEqual([]);
    expect(assetRegistry).toEqual([
      expect.objectContaining({
        id: 'signal-lens-calibration-paths',
        associatedObservationIds: [],
        authenticityClassification: 'presentation',
        publicationStatus: 'draft',
        declaredUse: 'presentation',
      }),
    ]);
    expect(pendingAssetIntakes).toHaveLength(5);
    expect(
      pendingAssetIntakes.every(
        (intake) =>
          intake.intakeStatus === 'pending' &&
          intake.requestedClassification === 'pending' &&
          !('filePath' in intake) &&
          !('externalUrl' in intake) &&
          !('source' in intake),
      ),
    ).toBe(true);
    expect(repository.getPublishableObservations()).not.toContainEqual(companionHabitat);
    expect(companionHabitat?.missingMaterials).toEqual(
      expect.arrayContaining([
        'Signal section — authored English and Simplified Chinese source material',
        'Question section — authored English and Simplified Chinese source material',
        'Hypothesis section — authored English and Simplified Chinese source material',
        'Experiment section — authored English and Simplified Chinese source material',
        'Experience section — authored English and Simplified Chinese source material',
        'Discovery section — authored English and Simplified Chinese source material',
        'Next Unknown section — authored English and Simplified Chinese source material',
        'Real hero and evidence assets — source files, provenance, rights clearance, public-use status, and accessibility descriptions',
        'Technical explanation — implementation details supplied and approved for public disclosure',
        'Current limitations and unresolved questions — source material supplied and approved for public disclosure',
      ]),
    );
  });

  it('keeps Signal Scanner pending when no attributable source, workflow, output, or evidence exists', () => {
    const signalScanner = pendingObservations.find(
      (observation) => observation.missionId === 'OH-02',
    );

    expect(signalScanner).toMatchObject({
      readiness: 'pending',
      slug: 'signal-scanner',
      localizedNarrativeAvailable: false,
    });
    expect(signalScanner).not.toHaveProperty('sections');
    expect(signalScanner).not.toHaveProperty('assets');
    expect(signalScanner?.missingMaterials).toEqual(
      expect.arrayContaining([
        'Attributable repository, README, and development documentation',
        'Verified input data sources and collection boundaries',
        'Verified processing workflow and technical explanation',
        'Real output, screenshot, report, or code evidence with public-use approval',
        'Owner-approved bilingual narrative, limitations, and unresolved questions',
      ]),
    );
  });
});
