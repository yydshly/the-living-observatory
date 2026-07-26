import type { AssetRegistryEntry, PendingAssetIntake } from './schema';

export const assetRegistry: AssetRegistryEntry[] = [
  {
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
  },
];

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
