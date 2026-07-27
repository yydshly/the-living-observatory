import type { ContentRegistry, Observation, PendingObservation } from './schema';

type SourceSnapshot = Readonly<{
  repository: string;
  commitSha: string;
  readmeUrl: string;
  associatedObservationId: 'OH-02' | 'OH-04' | 'OH-05';
}>;

const phase2SourceRecords: readonly SourceSnapshot[] = [
  {
    repository: 'yydshly/ai-frontier-radar',
    commitSha: 'bcbcf66adbd6fbd17ce922498ded37af303de823',
    readmeUrl:
      'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
    associatedObservationId: 'OH-02',
  },
  {
    repository: 'yydshly/share-get-video',
    commitSha: 'edd3c22d777c32fd67c4028483297c31995e0a3b',
    readmeUrl:
      'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
    associatedObservationId: 'OH-04',
  },
  {
    repository: 'yydshly/chalk-news-video',
    commitSha: 'c03f0fcf8c841b8806ce6b3b212b825469bdef3a',
    readmeUrl:
      'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md',
    associatedObservationId: 'OH-04',
  },
  {
    repository: 'yydshly/mcp-2099-agent-console',
    commitSha: '2c9a399513b00e5c250e8e363207af97538d4c6b',
    readmeUrl:
      'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
    associatedObservationId: 'OH-05',
  },
];

void phase2SourceRecords;

const missingPublicMaterials = [
  'Bilingual narrative sections',
  'Project description and core question',
  'Real hero asset with rights clearance',
  'Real evidence asset with rights clearance',
  'Related published Observation or Field Note',
  'Publication review',
];

const signalScannerMissingMaterials = [
  'Attributable repository, README, and development documentation',
  'Verified input data sources and collection boundaries',
  'Verified processing workflow and technical explanation',
  'Real output, screenshot, report, or code evidence with public-use approval',
  'Owner-approved bilingual narrative, limitations, and unresolved questions',
  'Real hero and evidence assets: source files, provenance, rights clearance, public-use status, and accessibility descriptions',
  'Publication review: project status, date, technical tags, related links, and claim review',
];

export const pendingObservations: PendingObservation[] = [
  {
    readiness: 'pending',
    missionId: 'OH-02',
    slug: 'signal-scanner',
    projectName: 'Signal Scanner / AI Frontier Radar',
    localizedNarrativeAvailable: false,
    missingMaterials: signalScannerMissingMaterials,
  },
  {
    readiness: 'pending',
    missionId: 'OH-03',
    slug: 'voice-chamber',
    projectName: 'Voice Chamber / Voice Lab',
    localizedNarrativeAvailable: false,
    missingMaterials: missingPublicMaterials,
  },
  {
    readiness: 'pending',
    missionId: 'OH-04',
    slug: 'emotion-cinema',
    projectName: 'Emotion Cinema / AI MV Generator',
    localizedNarrativeAvailable: false,
    missingMaterials: missingPublicMaterials,
  },
  {
    readiness: 'pending',
    missionId: 'OH-05',
    slug: 'autonomous-core',
    projectName: 'Autonomous Core / AI Agent / Skill',
    localizedNarrativeAvailable: false,
    missingMaterials: missingPublicMaterials,
  },
];

export const desktopGirlfriendObservation: Observation = {
  readiness: 'ready',
  missionId: 'OH-01',
  slug: 'desktop-girlfriend',
  projectStatus: 'active',
  publicationStatus: 'published',
  publicationDate: '2026-07-27',
  readingTimeMinutes: 4,
  projectName: {
    en: 'Desktop Girlfriend',
    zh: 'Desktop Girlfriend',
  },
  projectDescription: {
    en: 'A desktop-girlfriend project exploring emotional companionship.',
    zh: '桌面女友项目，探索情感陪伴。',
  },
  coreQuestion: {
    en: 'How can a companionship-oriented desktop experiment make its state, controls, and boundaries legible?',
    zh: '面向情感陪伴的桌面实验，如何让其状态、控制项与边界变得可理解？',
  },
  sections: {
    signal: {
      en: 'Desktop Girlfriend is a public repository record for a desktop AI companion prototype.',
      zh: 'Desktop Girlfriend 是一个桌面 AI 陪伴原型的公开仓库记录。',
    },
    question: {
      en: 'What must an emotional-companionship experiment make visible about its state, controls, and boundaries?',
      zh: '情感陪伴实验需要将哪些状态、控制项与边界清晰地呈现出来？',
    },
    hypothesis: {
      en: 'Explicit state and configuration may make a companionship experiment easier to inspect.',
      zh: '明确呈现状态与配置，或许能让陪伴实验更容易被审视。',
    },
    experiment: {
      en: 'The repository README records V2 as frozen and V3 as preparing. Separately, it documents desktop-shell and state-management work plus modules and configuration for text dialogue, TTS, ASR, configurable memory, configurable proactive companionship, avatar-state feedback, and a status panel. These are repository-documented modules and configuration, not independently observed runtime behavior.',
      zh: '仓库 README 记录项目处于“V2 已冻结、准备 V3”的阶段；此外，它分别记录了桌面壳层与状态管理工作，以及文本对话、TTS、ASR、可配置记忆、可配置主动陪伴、角色状态反馈和状态面板等模块与配置。这些是仓库文档记录的模块与配置，不是独立观察到的运行时行为。',
    },
    experience: {
      en: 'This public record exposes a code-and-documentation source boundary; it does not report user testing.',
      zh: '这份公开记录呈现代码与文档的来源边界；它不报告用户测试。',
    },
    discovery: {
      en: 'The README project-stage statement and its module/configuration overview are distinct kinds of source evidence.',
      zh: 'README 中的项目阶段说明与模块／配置概览是两类不同的来源证据。',
    },
    nextUnknown: {
      en: 'What reproducible public account could show how the documented modules work together in a future release?',
      zh: '未来版本可以提供怎样可复现的公开说明，以呈现这些已记录模块如何协同工作？',
    },
  },
  heroAssetId: 'oh01-desktop-girlfriend-readme',
  evidenceAssetIds: ['oh01-desktop-girlfriend-readme'],
  externalLinks: [
    {
      label: {
        en: 'View the reviewed README source',
        zh: '查看已审阅的 README 来源',
      },
      url: 'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md',
    },
  ],
  technicalTags: ['desktop-companion', 'repository-source', 'emotional-companionship'],
  relatedObservationIds: [],
  relatedFieldNoteIds: ['FN-01-desktop-girlfriend-source-record'],
  discoveryEvidenceLabels: ['creator-observation', 'design-hypothesis'],
};

export const contentRegistry: ContentRegistry = {
  observations: [desktopGirlfriendObservation, ...pendingObservations],
  fieldNotes: [
    {
      id: 'FN-01-desktop-girlfriend-source-record',
      slug: 'desktop-girlfriend-source-record',
      type: 'research-record',
      title: {
        en: 'Desktop Girlfriend source record',
        zh: 'Desktop Girlfriend 来源记录',
      },
      abstract: {
        en: 'A source record for the owner-cleared Desktop Girlfriend README snapshot reviewed on 2026-07-27.',
        zh: '这是一份关于 2026-07-27 审阅的、已获所有者公开许可的 Desktop Girlfriend README 快照的来源记录。',
      },
      body: {
        en: 'This research record preserves the commit-pinned public README used for OH-01. It records the repository’s V2 frozen / preparing for V3 project-stage statement separately from its documented module and configuration overview. It does not claim user results, independent runtime verification, private assets, or findings beyond the reviewed repository documentation.',
        zh: '这份研究记录保留了用于 OH-01 的提交固定版公开 README。它将仓库的“V2 已冻结、准备 V3”项目阶段说明，与其记录的模块和配置概览分开呈现。它不声称用户结果、独立运行时验证、私有资产，或超出已审阅仓库文档的结论。',
      },
      publicationDate: '2026-07-27',
      publicationStatus: 'published',
      relatedObservationIds: ['OH-01'],
      externalSources: [
        'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md',
      ],
      technicalTags: ['repository-source', 'readme', 'source-bound'],
    },
  ],
  assets: [
    {
      id: 'oh01-desktop-girlfriend-readme',
      name: 'Desktop Girlfriend README',
      assetType: 'document',
      sourceType: 'first-party',
      licenseStatus: 'cleared',
      associatedObservationIds: ['OH-01'],
      publicationStatus: 'published',
      truthType: 'real',
      altText: {
        en: 'Commit-pinned Desktop Girlfriend README source document.',
        zh: '提交固定版的 Desktop Girlfriend README 来源文档。',
      },
      captionTranscriptState: 'not-required',
      containsSpokenContent: false,
      usage: 'evidence',
      externalUrl:
        'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md',
    },
  ],
};
