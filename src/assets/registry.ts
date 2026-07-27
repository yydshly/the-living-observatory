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
    id: 'oh02-ai-frontier-radar-readme',
    name: 'AI Frontier Radar README',
    assetType: 'document',
    source: {
      sourceType: 'original',
      owner: 'yydshly',
      sourceUrl:
        'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
      acquisitionDate: '2026-07-27',
    },
    associatedObservationIds: ['OH-02'],
    authenticityClassification: 'evidence',
    licenseStatus: 'public-use-cleared',
    publicationStatus: 'published',
    externalUrl:
      'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
    description:
      'Commit-pinned public README source document for AI Frontier Radar; it records repository documentation and is not runtime proof.',
    accessibility: {
      documentSummary:
        'AI Frontier Radar repository README pinned to commit bcbcf66adbd6fbd17ce922498ded37af303de823. It is source evidence for the documented V1.0-beta local workflow, not independent runtime verification.',
    },
    declaredUse: 'evidence',
  },
  {
    id: 'oh04-video-capability-lab-readme',
    name: 'Video Capability Lab README',
    assetType: 'document',
    source: {
      sourceType: 'original',
      owner: 'yydshly',
      sourceUrl:
        'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
      acquisitionDate: '2026-07-27',
    },
    associatedObservationIds: ['OH-04'],
    authenticityClassification: 'evidence',
    licenseStatus: 'public-use-cleared',
    publicationStatus: 'published',
    externalUrl:
      'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
    description:
      'Commit-pinned public README source document for Video Capability Lab; it records repository documentation and is not runtime proof.',
    accessibility: {
      documentSummary:
        'Video Capability Lab repository README pinned to commit edd3c22d777c32fd67c4028483297c31995e0a3b. It is source evidence for documented capability states, not independent runtime verification.',
    },
    declaredUse: 'evidence',
  },
  {
    id: 'oh04-chalk-news-video-readme',
    name: 'Chalk News Video README',
    assetType: 'document',
    source: {
      sourceType: 'original',
      owner: 'yydshly',
      sourceUrl:
        'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md',
      acquisitionDate: '2026-07-27',
    },
    associatedObservationIds: ['OH-04'],
    authenticityClassification: 'evidence',
    licenseStatus: 'public-use-cleared',
    publicationStatus: 'published',
    externalUrl:
      'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md',
    description:
      'Commit-pinned public README source document for the Chalk News Video supporting pipeline; it records repository documentation and is not runtime proof.',
    accessibility: {
      documentSummary:
        'Chalk News Video repository README pinned to commit c03f0fcf8c841b8806ce6b3b212b825469bdef3a. It is source evidence for the supporting sample pipeline only, not independent runtime verification.',
    },
    declaredUse: 'evidence',
  },
  {
    id: 'oh05-mcp-2099-agent-console-readme',
    name: 'MCP 2099 Agent Console README',
    assetType: 'document',
    source: {
      sourceType: 'original',
      owner: 'yydshly',
      sourceUrl:
        'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
      acquisitionDate: '2026-07-27',
    },
    associatedObservationIds: ['OH-05'],
    authenticityClassification: 'evidence',
    licenseStatus: 'public-use-cleared',
    publicationStatus: 'published',
    externalUrl:
      'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
    description:
      'Commit-pinned public README source document for MCP 2099 Agent Console; it records repository documentation and is not runtime proof.',
    accessibility: {
      documentSummary:
        'MCP 2099 Agent Console repository README pinned to commit 2c9a399513b00e5c250e8e363207af97538d4c6b. It is source evidence for the documented Local Mock boundary, not independent runtime verification.',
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
    observationId: 'OH-03',
    requestedClassification: 'pending',
    requestedAssetType: 'image',
    intakeStatus: 'pending',
    missingMaterialNote,
  },
];
