import type { AssetRegistryEntry, PendingAssetIntake } from './schema';

export const assetRegistry: AssetRegistryEntry[] = [];

const missingMaterialNote =
  'No source file, provenance, rights information, or public-ready description has been provided yet.';

export const pendingAssetIntakes: PendingAssetIntake[] = [
  {
    observationId: 'OH-01',
    requestedClassification: 'pending',
    requestedAssetType: 'image',
    intakeStatus: 'pending',
    missingMaterialNote,
  },
  {
    observationId: 'OH-02',
    requestedClassification: 'pending',
    requestedAssetType: 'image',
    intakeStatus: 'pending',
    missingMaterialNote,
  },
  {
    observationId: 'OH-03',
    requestedClassification: 'pending',
    requestedAssetType: 'image',
    intakeStatus: 'pending',
    missingMaterialNote,
  },
  {
    observationId: 'OH-04',
    requestedClassification: 'pending',
    requestedAssetType: 'image',
    intakeStatus: 'pending',
    missingMaterialNote,
  },
  {
    observationId: 'OH-05',
    requestedClassification: 'pending',
    requestedAssetType: 'image',
    intakeStatus: 'pending',
    missingMaterialNote,
  },
];
