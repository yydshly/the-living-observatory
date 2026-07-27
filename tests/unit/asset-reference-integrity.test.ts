import { describe, expect, it } from 'vitest';

import type { PendingAssetIntake } from '../../src/assets/schema';
import { assetRegistry, pendingAssetIntakes } from '../../src/assets/registry';
import { validateAssetRegistry } from '../../src/assets/validation';
import { pendingObservations } from '../../src/content/examples';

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
        observations: pendingObservations,
      }).errors.join('\n');

      expect(errors).toContain(`OH-01 pendingIntakes.OH-01.${field}`);
    },
  );

  it('replaces only the OH-02, OH-04, and OH-05 pending intakes with registered README sources', () => {
    expect(pendingAssetIntakes.map((item) => item.observationId)).toEqual(['OH-03']);
    expect(
      assetRegistry
        .filter(
          (asset) =>
            asset.assetType === 'document' && asset.id !== 'oh01-desktop-girlfriend-readme',
        )
        .map((asset) => asset.id),
    ).toEqual([
      'oh02-ai-frontier-radar-readme',
      'oh04-video-capability-lab-readme',
      'oh04-chalk-news-video-readme',
      'oh05-mcp-2099-agent-console-readme',
    ]);
  });
});
