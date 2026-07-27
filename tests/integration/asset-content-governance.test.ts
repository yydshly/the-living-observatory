import { describe, expect, it } from 'vitest';

import type { AssetRegistryEntry } from '../../src/assets/schema';
import { assetRegistry, pendingAssetIntakes } from '../../src/assets/registry';
import { validateAssetRegistry } from '../../src/assets/validation';
import type {
  AssetReference as ContentAssetReference,
  ContentRegistry,
  FieldNote,
  Observation,
} from '../../src/content/schema';
import { validateContentRegistry } from '../../src/content/validation';
import { contentRegistry, pendingObservations } from '../../src/content/examples';

type ContentAssetUse = ContentAssetReference & {
  usage?: 'evidence' | 'presentation' | 'identity';
};

const localized = (value: string) => ({ en: value, zh: `${value} 中文` });

const registryAsset = (): AssetRegistryEntry => ({
  id: 'content-linked-asset',
  name: 'Authenticated presentation image',
  assetType: 'image',
  source: {
    sourceType: 'licensed',
    owner: 'Named rights holder',
    acquisitionDate: '2026-07-25',
  },
  associatedObservationIds: ['OH-02'],
  authenticityClassification: 'presentation',
  licenseStatus: 'public-use-cleared',
  publicationStatus: 'published',
  filePath: '/assets/presentation/content-linked-asset/presentation-image.jpg',
  description: 'A licensed presentation image for the Observation.',
  accessibility: { altText: 'Presentation image for Signal Scanner.' },
});

const contentReference = (usage: ContentAssetUse['usage'] = 'presentation'): ContentAssetUse => ({
  id: 'content-linked-asset',
  name: 'Content asset reference',
  assetType: 'image',
  sourceType: 'third-party',
  licenseStatus: 'cleared',
  associatedObservationIds: ['OH-02'],
  publicationStatus: 'published',
  truthType: 'real',
  altText: localized('Content asset reference'),
  captionTranscriptState: 'not-required',
  containsSpokenContent: false,
  path: '/assets/presentation/content-linked-asset/presentation-image.jpg',
  usage,
});

const readyObservation = (): Observation => ({
  readiness: 'ready',
  missionId: 'OH-02',
  slug: 'asset-governance-attack-fixture',
  projectStatus: 'active',
  publicationStatus: 'published',
  publicationDate: '2026-07-25',
  readingTimeMinutes: 1,
  projectName: localized('Asset governance attack fixture'),
  projectDescription: localized('A complete test-only Observation.'),
  coreQuestion: localized('Can registry authenticity be bypassed?'),
  sections: {
    signal: localized('Test signal'),
    question: localized('Test question'),
    hypothesis: localized('Test hypothesis'),
    experiment: localized('Test experiment'),
    experience: localized('Test experience'),
    discovery: localized('Test discovery'),
    nextUnknown: localized('Test next unknown'),
  },
  heroAssetId: 'content-linked-asset',
  evidenceAssetIds: ['content-linked-asset'],
  externalLinks: [],
  technicalTags: ['test-fixture'],
  relatedObservationIds: [],
  relatedFieldNoteIds: ['FN-ASSET-GOVERNANCE'],
  discoveryEvidenceLabels: ['design-hypothesis'],
});

const relatedFieldNote = (): FieldNote => ({
  id: 'FN-ASSET-GOVERNANCE',
  slug: 'asset-governance-note',
  type: 'experiment-log',
  title: localized('Asset governance fixture note'),
  abstract: localized('Test-only related content.'),
  body: localized('Test-only related content body.'),
  publicationDate: '2026-07-25',
  publicationStatus: 'published',
  relatedObservationIds: ['OH-02'],
  externalSources: [],
  technicalTags: ['test-fixture'],
});

const validate = (asset = registryAsset(), reference = contentReference()) =>
  validateAssetRegistry({
    assets: [asset],
    pendingIntakes: [],
    assetReferences: [reference],
    observations: [readyObservation()],
  });

describe('content AssetReference governance integration', () => {
  it('accepts a content AssetReference that resolves to the matching public registry entry', () => {
    expect(validate().errors).toEqual([]);
  });

  it('rejects an unknown content AssetReference ID with its Observation association', () => {
    const reference = contentReference();
    reference.id = 'unknown-content-asset';

    expect(validate(registryAsset(), reference).errors.join('\n')).toContain(
      'OH-02 assetReferences.unknown-content-asset.id',
    );
  });

  it('rejects content AssetReferences to wrongly-associated, unpublished, or unlicensed registry assets', () => {
    const asset = registryAsset();
    asset.associatedObservationIds = ['OH-03'];
    asset.publicationStatus = 'draft';
    asset.licenseStatus = 'restricted';

    const errors = validate(asset).errors.join('\n');
    expect(errors).toContain('OH-02 assetReferences.content-linked-asset.associatedObservationIds');
    expect(errors).toContain('OH-02 assetReferences.content-linked-asset.publicationStatus');
    expect(errors).toContain('OH-02 assetReferences.content-linked-asset.licenseStatus');
  });

  it.each(['evidence', 'identity'] as const)(
    'rejects a generated registry asset for a content %s use',
    (usage) => {
      const asset = registryAsset();
      asset.authenticityClassification = 'generated';
      asset.filePath = '/assets/generated/content-linked-asset/presentation-image.jpg';
      const reference = contentReference(usage);

      expect(validate(asset, reference).errors.join('\n')).toContain(
        `OH-02 assetReferences.content-linked-asset.usage`,
      );
    },
  );

  it('rejects a generated registered asset used as a ready Observation hero and evidence when the reference omits usage and claims to be real', () => {
    const asset = registryAsset();
    asset.authenticityClassification = 'generated';
    asset.filePath = '/assets/generated/content-linked-asset/presentation-image.jpg';
    const reference = contentReference();
    delete reference.usage;
    reference.truthType = 'real';
    const content: ContentRegistry = {
      observations: [readyObservation()],
      fieldNotes: [relatedFieldNote()],
      assets: [reference],
    };

    expect(validateContentRegistry(content).errors).toEqual([]);

    const errors = validateAssetRegistry({
      assets: [asset],
      pendingIntakes: [],
      assetReferences: content.assets,
      observations: content.observations,
    }).errors.join('\n');
    expect(errors).toContain(
      'OH-02 assetReferences.content-linked-asset.heroAssetId cannot use generated material',
    );
    expect(errors).toContain(
      'OH-02 assetReferences.content-linked-asset.evidenceAssetIds cannot use generated material',
    );
  });

  it('governs the published Desktop Girlfriend README as matching real source evidence', () => {
    expect(validateContentRegistry(contentRegistry).errors).toEqual([]);
    expect(
      validateAssetRegistry({
        assets: assetRegistry,
        pendingIntakes: pendingAssetIntakes,
        assetReferences: contentRegistry.assets,
        observations: contentRegistry.observations,
      }).errors,
    ).toEqual([]);

    expect(contentRegistry.assets).toContainEqual(
      expect.objectContaining({
        id: 'oh01-desktop-girlfriend-readme',
        assetType: 'document',
        sourceType: 'first-party',
        licenseStatus: 'cleared',
        associatedObservationIds: ['OH-01'],
        publicationStatus: 'published',
        truthType: 'real',
        containsSpokenContent: false,
        usage: 'evidence',
        externalUrl:
          'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md',
      }),
    );
    expect(pendingObservations.map((item) => item.missionId)).not.toContain('OH-01');
  });

  it('rejects a Phase 2 README reference when its Observation association does not match', () => {
    const sourceAsset = assetRegistry.find((asset) => asset.id === 'oh02-ai-frontier-radar-readme');
    const reference = contentReference();
    reference.id = 'oh02-ai-frontier-radar-readme';
    reference.associatedObservationIds = ['OH-04'];

    expect(sourceAsset).toBeDefined();
    expect(
      validateAssetRegistry({
        assets: assetRegistry,
        pendingIntakes: pendingAssetIntakes,
        assetReferences: [reference],
        observations: contentRegistry.observations,
      }).errors.join('\n'),
    ).toContain('OH-04 assetReferences.oh02-ai-frontier-radar-readme.associatedObservationIds');
  });
});
