import { describe, expect, it } from 'vitest';

import { assetRegistry, pendingAssetIntakes } from '../../src/assets/registry';
import { assetRegistryEntrySchema, type AssetRegistryEntry } from '../../src/assets/schema';
import { createAssetRepository } from '../../src/assets/repository';
import { validateAssetRegistry } from '../../src/assets/validation';
import { contentRegistry, pendingObservations } from '../../src/content/examples';

const missionId = 'OH-02';

const validPublicImage = (): AssetRegistryEntry => ({
  id: 'asset-valid-image',
  name: 'Authenticated field photograph',
  assetType: 'image',
  source: {
    sourceType: 'original',
    owner: 'Observatory research team',
    acquisitionDate: '2026-07-25',
  },
  associatedObservationIds: [missionId],
  authenticityClassification: 'evidence',
  licenseStatus: 'public-use-cleared',
  publicationStatus: 'published',
  filePath: '/assets/evidence/asset-valid-image/field-photograph.jpg',
  description: 'A documentary photograph supplied by its recorded owner.',
  accessibility: { altText: 'Researcher records a field observation.' },
});

const validSignalLensPresentationAsset = (): AssetRegistryEntry => ({
  id: 'signal-lens-calibration-paths',
  name: 'Signal Lens calibration paths',
  assetType: 'image',
  source: {
    sourceType: 'original',
    owner: 'The Living Observatory',
    acquisitionDate: '2026-07-25',
  },
  associatedObservationIds: [],
  authenticityClassification: 'presentation',
  licenseStatus: 'public-use-cleared',
  publicationStatus: 'draft',
  filePath: '/assets/presentation/signal-lens-calibration-paths/calibration-paths.svg',
  description: 'A locally authored procedural SVG for internal Signal Lens calibration review.',
  accessibility: {
    altText: 'Four calibrated paths extend from a rectangular slit on an optical instrument.',
  },
  declaredUse: 'presentation',
});

const phase2ReadmeSources = [
  {
    id: 'oh02-ai-frontier-radar-readme',
    observationId: 'OH-02',
    url: 'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
  },
  {
    id: 'oh04-video-capability-lab-readme',
    observationId: 'OH-04',
    url: 'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
  },
  {
    id: 'oh04-chalk-news-video-readme',
    observationId: 'OH-04',
    url: 'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md',
  },
  {
    id: 'oh05-mcp-2099-agent-console-readme',
    observationId: 'OH-05',
    url: 'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
  },
] as const;

const isCommitPinnedPublicReadmeEvidence = (
  asset: AssetRegistryEntry,
  expectedObservationId: string,
) =>
  asset.assetType === 'document' &&
  asset.authenticityClassification === 'evidence' &&
  asset.licenseStatus === 'public-use-cleared' &&
  asset.publicationStatus === 'published' &&
  asset.associatedObservationIds.length === 1 &&
  asset.associatedObservationIds[0] === expectedObservationId &&
  asset.source.sourceType === 'original' &&
  asset.source.sourceUrl === asset.externalUrl &&
  /\/blob\/[0-9a-f]{40}\/README\.md$/.test(asset.source.sourceUrl ?? '') &&
  Boolean(asset.accessibility.documentSummary?.trim()) &&
  /not runtime proof/i.test(asset.description);

const validate = (assets: AssetRegistryEntry[] = [validPublicImage()]) =>
  validateAssetRegistry({
    assets,
    pendingIntakes: [],
    assetReferences: [],
    observations: pendingObservations,
  });

describe('asset registry governance', () => {
  it('accepts a registered public asset with complete provenance and accessibility', () => {
    expect(validate().errors).toEqual([]);
  });

  it('rejects a published asset with an unknown source', () => {
    const asset = validPublicImage();
    asset.source.sourceType = 'unknown';

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.source.sourceType`,
    );
  });

  it('rejects a published asset without a public-use license', () => {
    const asset = validPublicImage();
    asset.licenseStatus = 'restricted';

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.licenseStatus`,
    );
  });

  it('rejects generated material declared as evidence', () => {
    const asset = validPublicImage();
    asset.authenticityClassification = 'generated';
    asset.declaredUse = 'evidence';
    asset.filePath = '/assets/generated/asset-valid-image/field-photograph.jpg';

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.authenticityClassification`,
    );
  });

  it('rejects generated material declared as identity', () => {
    const asset = validPublicImage();
    asset.authenticityClassification = 'generated';
    asset.declaredUse = 'identity';
    asset.filePath = '/assets/generated/asset-valid-image/field-photograph.jpg';

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.authenticityClassification`,
    );
  });

  it('keeps generated material out of evidence directories', () => {
    const asset = validPublicImage();
    asset.authenticityClassification = 'generated';

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.filePath`,
    );
  });

  it('rejects evidence without a real, original, or licensed provenance type', () => {
    const asset = validPublicImage();
    asset.source.sourceType = 'unknown';

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.source.sourceType`,
    );
  });

  it('rejects a media asset without a description', () => {
    const asset = validPublicImage();
    asset.description = '';

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.description`,
    );
  });

  it('rejects an image without alt text', () => {
    const asset = validPublicImage();
    asset.accessibility = {};

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.accessibility.altText`,
    );
  });

  it('rejects spoken video without an available transcript or caption reference', () => {
    const asset = validPublicImage();
    asset.assetType = 'video';
    asset.filePath = '/assets/evidence/asset-valid-image/field-recording.mp4';
    asset.accessibility = { visualDescription: 'A recorded field interview.' };
    asset.technical = { containsSpokenContent: true };

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.accessibility.transcriptReference`,
    );
  });

  it.each([
    ['invalid local path', 'invalid', 'filePath'],
    ['path and URL together', 'both', 'filePath'],
    ['missing path and URL', 'neither', 'filePath'],
    ['non-HTTPS external URL', 'http', 'externalUrl'],
  ])('rejects %s and names the asset and field', (_label, mode, field) => {
    const asset = validPublicImage();
    if (mode === 'invalid') asset.filePath = '/assets/evidence/field-photograph.jpg';
    if (mode === 'both') asset.externalUrl = 'https://www.iana.org/domains/reserved';
    if (mode === 'neither') delete asset.filePath;
    if (mode === 'http') {
      delete asset.filePath;
      asset.externalUrl = 'http://www.iana.org/domains/reserved';
    }

    expect(validate([asset]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.${field}`,
    );
  });

  it('rejects duplicate asset IDs', () => {
    const duplicate = validPublicImage();

    expect(validate([validPublicImage(), duplicate]).errors.join('\n')).toContain(
      `${missionId} assets.asset-valid-image.id`,
    );
  });

  it('rejects an unknown Observation relationship', () => {
    const asset = validPublicImage();
    asset.associatedObservationIds = ['OH-UNKNOWN'];

    expect(validate([asset]).errors.join('\n')).toContain(
      'OH-UNKNOWN assets.asset-valid-image.associatedObservationIds',
    );
  });

  it('accepts a draft presentation asset without an Observation association', () => {
    const result = validate([validSignalLensPresentationAsset()]);

    expect(result.errors).toEqual([]);
    expect(result.registry.assets).toEqual([validSignalLensPresentationAsset()]);
  });

  it.each([
    [
      'evidence material',
      (asset: AssetRegistryEntry) => {
        asset.authenticityClassification = 'evidence';
        asset.declaredUse = 'evidence';
      },
    ],
    [
      'identity material',
      (asset: AssetRegistryEntry) => {
        asset.authenticityClassification = 'identity';
        asset.declaredUse = 'identity';
      },
    ],
    [
      'generated material',
      (asset: AssetRegistryEntry) => {
        asset.authenticityClassification = 'generated';
      },
    ],
    [
      'pending material',
      (asset: AssetRegistryEntry) => {
        asset.authenticityClassification = 'pending';
      },
    ],
    [
      'published presentation material',
      (asset: AssetRegistryEntry) => {
        asset.publicationStatus = 'published';
      },
    ],
    [
      'an absent declared use',
      (asset: AssetRegistryEntry) => {
        delete asset.declaredUse;
      },
    ],
    [
      'an evidence declared use',
      (asset: AssetRegistryEntry) => {
        asset.declaredUse = 'evidence';
      },
    ],
    [
      'an identity declared use',
      (asset: AssetRegistryEntry) => {
        asset.declaredUse = 'identity';
      },
    ],
  ])('rejects unassociated %s directly in the schema', (_label, change) => {
    const asset = validSignalLensPresentationAsset();
    change(asset);

    expect(assetRegistryEntrySchema.safeParse(asset).success).toBe(false);
  });

  it('rejects an unassociated draft presentation asset declared for evidence', () => {
    const asset = validSignalLensPresentationAsset();
    asset.declaredUse = 'evidence';

    expect(validate([asset]).errors.join('\n')).toContain(
      'asset-registry assets.signal-lens-calibration-paths.declaredUse',
    );
  });

  it('registers the Signal Lens calibration paths as a local draft presentation asset', () => {
    const result = validateAssetRegistry({
      assets: assetRegistry,
      pendingIntakes: pendingAssetIntakes,
      assetReferences: [],
      observations: contentRegistry.observations,
    });

    expect(result.errors).toEqual([]);
    expect(assetRegistry).toEqual(
      expect.arrayContaining([
        validSignalLensPresentationAsset(),
        expect.objectContaining({ id: 'oh01-desktop-girlfriend-readme' }),
      ]),
    );
    expect(pendingAssetIntakes.map((intake) => intake.observationId)).toEqual(['OH-03']);
  });

  it('registers the owner-cleared Desktop Girlfriend README as a published evidence document', () => {
    const asset = createAssetRepository({
      assets: assetRegistry,
      pendingIntakes: pendingAssetIntakes,
      assetReferences: [],
      observations: contentRegistry.observations,
    }).getPublishedAsset('oh01-desktop-girlfriend-readme');

    expect(asset).toMatchObject({
      id: 'oh01-desktop-girlfriend-readme',
      assetType: 'document',
      authenticityClassification: 'evidence',
      associatedObservationIds: ['OH-01'],
      source: {
        sourceType: 'original',
        owner: 'yydshly',
        sourceUrl:
          'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md',
      },
      licenseStatus: 'public-use-cleared',
      publicationStatus: 'published',
      externalUrl:
        'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md',
      accessibility: {
        documentSummary: expect.stringMatching(/(?=.*Desktop Girlfriend)(?=.*桌面女友)/s),
      },
      declaredUse: 'evidence',
    });
  });

  it('registers exactly four commit-pinned public README evidence documents for Phase 2', () => {
    const phase2Assets = assetRegistry.filter((asset) =>
      phase2ReadmeSources.some((source) => source.id === asset.id),
    );

    expect(phase2Assets.map((asset) => asset.id)).toEqual(
      phase2ReadmeSources.map((source) => source.id),
    );
    expect(pendingAssetIntakes.map((intake) => intake.observationId)).toEqual(['OH-03']);
    expect(
      validateAssetRegistry({
        assets: assetRegistry,
        pendingIntakes: pendingAssetIntakes,
        assetReferences: [],
        observations: contentRegistry.observations,
      }).errors,
    ).toEqual([]);

    phase2ReadmeSources.forEach((source) => {
      const asset = phase2Assets.find((candidate) => candidate.id === source.id);

      expect(asset).toBeDefined();
      expect(isCommitPinnedPublicReadmeEvidence(asset!, source.observationId)).toBe(true);
      expect(asset).toMatchObject({
        source: { sourceUrl: source.url },
        externalUrl: source.url,
        declaredUse: 'evidence',
      });
    });
  });

  it.each([
    [
      'a README URL without its commit SHA',
      (asset: AssetRegistryEntry) => {
        asset.source.sourceUrl = 'https://github.com/yydshly/ai-frontier-radar/blob/main/README.md';
        asset.externalUrl = asset.source.sourceUrl;
      },
      'OH-02',
    ],
    [
      'an absent public-use decision',
      (asset: AssetRegistryEntry) => {
        asset.licenseStatus = 'unknown';
      },
      'OH-02',
    ],
    [
      'a mismatched Observation association',
      (asset: AssetRegistryEntry) => {
        asset.associatedObservationIds = ['OH-03'];
      },
      'OH-02',
    ],
  ])(
    'rejects %s from the commit-pinned README evidence fixture',
    (_label, mutate, observationId) => {
      const registered = assetRegistry.find(
        (asset) => asset.id === 'oh02-ai-frontier-radar-readme',
      );

      expect(registered).toBeDefined();
      const candidate = structuredClone(registered!);
      mutate(candidate);

      expect(isCommitPinnedPublicReadmeEvidence(candidate, observationId)).toBe(false);
    },
  );
});
