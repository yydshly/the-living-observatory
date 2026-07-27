import type { AssetRegistryEntry, PendingAssetIntake } from './schema';

export const assetRegistry: AssetRegistryEntry[] = [
  {
    id: 'oh01-desktop-girlfriend-readme',
    name: 'Desktop Girlfriend README',
    assetType: 'document',
    source: {
      sourceType: 'original',
      owner: 'yydshly',
      sourceUrl:
        'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md',
      acquisitionDate: '2026-07-27',
    },
    associatedObservationIds: ['OH-01'],
    authenticityClassification: 'evidence',
    licenseStatus: 'public-use-cleared',
    publicationStatus: 'published',
    externalUrl:
      'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md',
    description:
      'Owner-cleared public README document pinned to the reviewed Desktop Girlfriend repository commit.',
    accessibility: {
      documentSummary:
        'Desktop Girlfriend repository README pinned to commit bf0de178d258357b1aa88d3151c4bb8ebc7bb797. It documents the stated V2 frozen / preparing for V3 project stage and a separate module/configuration overview; it is source evidence, not independent runtime verification. 桌面女友（Desktop Girlfriend）仓库 README，固定至提交 bf0de178d258357b1aa88d3151c4bb8ebc7bb797。它记录“V2 已冻结、准备 V3”的项目阶段，以及独立的模块／配置概览；这是来源证据，不是独立运行时验证。',
    },
    declaredUse: 'evidence',
  },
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
