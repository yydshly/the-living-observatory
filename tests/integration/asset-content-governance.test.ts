import { describe, expect, it } from 'vitest';

import type { AssetRegistryEntry } from '../../src/assets/schema';
import { validateAssetRegistry } from '../../src/assets/validation';
import type { AssetReference as ContentAssetReference } from '../../src/content/schema';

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

const validate = (asset = registryAsset(), reference = contentReference()) =>
  validateAssetRegistry({
    assets: [asset],
    pendingIntakes: [],
    assetReferences: [reference],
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
      reference.truthType = 'generated';

      expect(validate(asset, reference).errors.join('\n')).toContain(
        `OH-02 assetReferences.content-linked-asset.usage`,
      );
    },
  );
});
