import { describe, expect, it } from 'vitest';

import type { AssetRegistryEntry, PendingAssetIntake } from '../../src/assets/schema';
import { validateAssetRegistry } from '../../src/assets/validation';

const asset = (): AssetRegistryEntry => ({
  id: 'asset-reference-target',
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
  filePath: '/assets/presentation/asset-reference-target/presentation-image.jpg',
  description: 'A licensed presentation image for the Observation.',
  accessibility: { altText: 'Presentation image for Signal Scanner.' },
});

const intake = (): PendingAssetIntake => ({
  observationId: 'OH-01',
  requestedClassification: 'evidence',
  requestedAssetType: 'image',
  intakeStatus: 'pending',
  missingMaterialNote:
    'No source file, provenance, rights information, or public-ready description has been provided yet.',
});

describe('asset reference integrity', () => {
  it.each(['filePath', 'externalUrl', 'source', 'licenseStatus', 'description'])(
    'rejects a pending intake containing a fabricated %s claim',
    (field) => {
      const invalid = {
        ...intake(),
        [field]: field === 'description' ? 'Invented photo.' : 'claim',
      };

      const errors = validateAssetRegistry({
        assets: [],
        pendingIntakes: [invalid],
        assetReferences: [],
      }).errors.join('\n');

      expect(errors).toContain(`OH-01 pendingIntakes.OH-01.${field}`);
    },
  );

  it('rejects a content reference to an unknown registry asset', () => {
    const errors = validateAssetRegistry({
      assets: [],
      pendingIntakes: [],
      assetReferences: [{ id: 'asset-missing', observationId: 'OH-03', usage: 'presentation' }],
    }).errors.join('\n');

    expect(errors).toContain('OH-03 assetReferences.asset-missing.id');
  });

  it('rejects an unresolved or unpublished registry reference', () => {
    const unpublished = asset();
    unpublished.publicationStatus = 'draft';
    unpublished.licenseStatus = 'restricted';

    const errors = validateAssetRegistry({
      assets: [unpublished],
      pendingIntakes: [],
      assetReferences: [
        { id: 'asset-reference-target', observationId: 'OH-03', usage: 'presentation' },
        { id: 'asset-reference-target', observationId: 'OH-02', usage: 'presentation' },
      ],
    }).errors.join('\n');

    expect(errors).toContain('OH-03 assetReferences.asset-reference-target.observationId');
    expect(errors).toContain('OH-02 assetReferences.asset-reference-target.publicationStatus');
    expect(errors).toContain('OH-02 assetReferences.asset-reference-target.licenseStatus');
  });

  it('rejects a generated asset when a future content reference uses it as evidence', () => {
    const generated = asset();
    generated.authenticityClassification = 'generated';
    generated.filePath = '/assets/generated/asset-reference-target/presentation-image.jpg';

    const errors = validateAssetRegistry({
      assets: [generated],
      pendingIntakes: [],
      assetReferences: [
        { id: 'asset-reference-target', observationId: 'OH-02', usage: 'evidence' },
      ],
    }).errors.join('\n');

    expect(errors).toContain('OH-02 assetReferences.asset-reference-target.usage');
  });
});
