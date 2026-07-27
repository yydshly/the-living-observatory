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

export const pendingObservations: PendingObservation[] = [
  {
    readiness: 'pending',
    missionId: 'OH-03',
    slug: 'voice-chamber',
    projectName: 'Voice Chamber / Voice Lab',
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

const aiFrontierRadarObservation: Observation = {
  readiness: 'ready',
  missionId: 'OH-02',
  slug: 'ai-frontier-radar',
  projectStatus: 'active',
  publicationStatus: 'published',
  publicationDate: '2026-07-27',
  readingTimeMinutes: 3,
  projectName: { en: 'AI Frontier Radar', zh: 'AI Frontier Radar 智能前沿雷达' },
  projectDescription: {
    en: 'A commit-pinned README source record for a documented V1.0-beta first usable loop.',
    zh: '一份固定提交 README 的来源记录，记录已文档化的 V1.0-beta 第一可用闭环。',
  },
  coreQuestion: {
    en: 'How can a local documented workflow be described without turning repository text into runtime proof?',
    zh: '如何描述本地的文档化工作流，而不把仓库文本写成运行时证明？',
  },
  sections: {
    signal: {
      en: 'The reviewed README identifies this snapshot as “V1.0-beta First Usable Loop.” That is a statement about the source document, not an independent execution review.',
      zh: '已审阅的 README 将该快照标为“V1.0-beta 第一可用闭环版”。这是对来源文档的陈述，不是独立执行审阅。',
    },
    question: {
      en: 'What does a local first-usable-loop source record make inspectable while its claims stay at the README boundary?',
      zh: '当主张保持在 README 边界内时，一份本地第一可用闭环来源记录能让什么内容可被审阅？',
    },
    hypothesis: {
      en: 'A source-bounded account may make the difference between a documented workflow and independently observed behavior easier to inspect. This is an editorial hypothesis.',
      zh: '一份有来源边界的说明或许能让人更容易审阅文档化工作流与独立观察行为之间的差异。这是一项编辑假设。',
    },
    experiment: {
      en: 'The README documents source management and detection, a candidate pool, a generation queue, and InsightCard. This record treats that list as documentation, not as independently run stages.',
      zh: 'README 记录了来源管理与探测、候选池、生成队列和 InsightCard。本记录将该清单视为文档内容，而非独立运行过的阶段。',
    },
    experience: {
      en: 'This source record does not provide an independently observed account of people using the workflow or of an outcome beyond the reviewed documentation.',
      zh: '这份来源记录不提供关于人们使用该工作流或超出已审阅文档范围的结果的独立观察说明。',
    },
    discovery: {
      en: 'The README positions the V1.0-beta loop for personal local use. This is a documented scope statement, not a service-availability claim.',
      zh: 'README 将 V1.0-beta 闭环定位为个人本地使用。这是文档化的范围陈述，不是服务可用性主张。',
    },
    nextUnknown: {
      en: 'Independent evidence would be needed to establish runtime behavior or outputs beyond this repository record.',
      zh: '若要建立超出此仓库记录的运行时行为或输出，仍需要独立证据。',
    },
  },
  heroAssetId: 'oh02-ai-frontier-radar-readme',
  evidenceAssetIds: ['oh02-ai-frontier-radar-readme'],
  externalLinks: [
    {
      label: { en: 'View the reviewed README source', zh: '查看已审阅的 README 来源' },
      url: 'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
    },
  ],
  technicalTags: ['repository-source', 'readme', 'local-workflow', 'source-bound'],
  relatedObservationIds: ['OH-01'],
  relatedFieldNoteIds: [],
  discoveryEvidenceLabels: ['creator-observation', 'design-hypothesis'],
};

const videoCapabilityLabObservation: Observation = {
  readiness: 'ready',
  missionId: 'OH-04',
  slug: 'video-capability-lab',
  projectStatus: 'active',
  publicationStatus: 'published',
  publicationDate: '2026-07-27',
  readingTimeMinutes: 4,
  projectName: { en: 'Video Capability Lab', zh: '视频能力实验室' },
  projectDescription: {
    en: 'A two-source README record for a capability-validation environment that compares documented video-generation route states.',
    zh: '一份双来源 README 记录，记录比较已文档化视频生成路线状态的能力验证环境。',
  },
  coreQuestion: {
    en: 'Which documented route states can support a shared-video experiment without extending labels into unsupported outcome claims?',
    zh: '哪些文档化路线状态能支持共享视频实验，而不把标签延伸为无依据的结果主张？',
  },
  sections: {
    signal: {
      en: 'The primary README frames Video Capability Lab as a capability-validation environment for comparing video-generation routes with explainable, traceable, comparable steps.',
      zh: '主要 README 将视频能力实验室定位为比较视频生成路线的能力验证环境，并强调可解释、可追溯、可比较的步骤。',
    },
    question: {
      en: 'Which documented route states provide evidence for a shared-video experiment while keeping output claims within the primary README?',
      zh: '在将输出主张限定于主要 README 的前提下，哪些文档化路线状态能为共享视频实验提供证据？',
    },
    hypothesis: {
      en: 'A common test scenario can make route trade-offs discussable when labels, inputs, and result states stay visible. This is a research hypothesis.',
      zh: '当标签、输入和结果状态保持可见时，统一测试场景可以让路线取舍被讨论。这是一项研究假设。',
    },
    experiment: {
      en: 'The primary README documents three Real routes, one Manual route, three Mock routes, and one Reserved route. These are documented states, not a claim that every route behaves the same way.',
      zh: '主要 README 记录了三条 Real 路线、一条 Manual 路线、三条 Mock 路线和一条 Reserved 路线。这些是文档状态，不是所有路线行为相同的主张。',
    },
    experience: {
      en: 'The primary source documents that local_frame_compose can produce an MP4 when FFmpeg is available, and also notes that a successful HTTP response can contain a failed experiment state.',
      zh: '主要来源记录了在 FFmpeg 可用时 local_frame_compose 可以生成 MP4，也说明成功的 HTTP 响应可以包含失败的实验状态。',
    },
    discovery: {
      en: 'The primary source establishes the capability-research framing. Separately, the supporting README documents its own sample pipeline and output boundary; it does not substantiate the primary source.',
      zh: '主要来源建立能力研究定位。另行作为支持来源的 README 记录其自身的示例管线和输出边界；它不为主要来源作证。',
    },
    nextUnknown: {
      en: 'The next question is how to collect comparable observations for each documented route without extending a route label into an unsupported outcome claim.',
      zh: '下一步问题是如何为每条文档化路线收集可比较的观察，而不把路线标签扩展为无依据的结果主张。',
    },
  },
  heroAssetId: 'oh04-video-capability-lab-readme',
  evidenceAssetIds: ['oh04-video-capability-lab-readme', 'oh04-chalk-news-video-readme'],
  externalLinks: [
    {
      label: { en: 'View the primary README source', zh: '查看主要 README 来源' },
      url: 'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
    },
    {
      label: { en: 'View the supporting README source', zh: '查看支持 README 来源' },
      url: 'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md',
    },
  ],
  technicalTags: ['repository-source', 'readme', 'route-states', 'source-bound'],
  relatedObservationIds: ['OH-01'],
  relatedFieldNoteIds: [],
  discoveryEvidenceLabels: ['creator-observation', 'design-hypothesis'],
};

const mcp2099AgentConsoleObservation: Observation = {
  readiness: 'ready',
  missionId: 'OH-05',
  slug: 'mcp-2099-agent-console',
  projectStatus: 'active',
  publicationStatus: 'published',
  publicationDate: '2026-07-27',
  readingTimeMinutes: 3,
  projectName: { en: 'MCP 2099 Agent Console', zh: 'MCP 2099 智能体控制台' },
  projectDescription: {
    en: 'A commit-pinned README source record for a documented React/WebGL console and Local Mock frontend boundary.',
    zh: '一份固定提交 README 的来源记录，记录已文档化的 React/WebGL 控制台与 Local Mock 前端边界。',
  },
  coreQuestion: {
    en: 'How can a console-flow demonstration stay useful while its claims remain limited to a documented local adapter and contract?',
    zh: '当主张限定于文档化本地适配器与合约时，控制台流程演示如何保持有用？',
  },
  sections: {
    signal: {
      en: 'The pinned README frames MCP 2099 as a cinematic React/WebGL console for a generic Agent Platform and describes a shared contract for named console states.',
      zh: '固定 README 将 MCP 2099 定位为面向通用智能体平台的电影感 React/WebGL 控制台，并描述了用于命名控制台状态的共享合约。',
    },
    question: {
      en: 'How can a console-flow demonstration remain useful while its claims stay at the documented local adapter and contract boundary?',
      zh: '当主张保持在文档化本地适配器和合约边界内时，控制台流程演示如何保持有用？',
    },
    hypothesis: {
      en: 'Making adapter state explicit may make a local demonstration legible: Local Mock is the documented current path, while a future remote adapter is a separate integration question.',
      zh: '明确适配器状态或许能让本地演示更易理解：Local Mock 是文档化的当前路径，而未来远程适配器是独立的集成问题。',
    },
    experiment: {
      en: 'The documented local flow uses VITE_AGENT_TRANSPORT=local-mock. The README says the repository currently uses the Local Mock adapter so a task flow can be demonstrated without a backend.',
      zh: '文档化的本地流程使用 VITE_AGENT_TRANSPORT=local-mock。README 说明仓库当前使用 Local Mock 适配器，因此可以在没有后端的情况下演示任务流程。',
    },
    experience: {
      en: 'The visible experience in this record is limited to the documented local demonstration. The source package does not observe an external system, an actual event stream, or a user outcome.',
      zh: '本记录中的可见体验仅限于文档化本地演示。该来源包不观察外部系统、实际事件流或用户结果。',
    },
    discovery: {
      en: 'The README separates current Local Mock documentation from a future remote adapter. Its remote settings and integration guide describe preparation, not a reviewed connected system.',
      zh: 'README 将当前 Local Mock 文档与未来远程适配器区分开来。其远程设置和集成指南描述的是准备工作，而不是经过审阅的连接系统。',
    },
    nextUnknown: {
      en: 'A remote integration would need separate evidence for endpoint behavior, authentication constraints, event delivery, and result handling.',
      zh: '远程集成需要对端点行为、认证约束、事件传递和结果处理提供独立证据。',
    },
  },
  heroAssetId: 'oh05-mcp-2099-agent-console-readme',
  evidenceAssetIds: ['oh05-mcp-2099-agent-console-readme'],
  externalLinks: [
    {
      label: { en: 'View the reviewed README source', zh: '查看已审阅的 README 来源' },
      url: 'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
    },
  ],
  technicalTags: ['repository-source', 'react-webgl', 'local-mock', 'source-bound'],
  relatedObservationIds: ['OH-01'],
  relatedFieldNoteIds: [],
  discoveryEvidenceLabels: ['creator-observation', 'design-hypothesis'],
};

export const contentRegistry: ContentRegistry = {
  observations: [
    desktopGirlfriendObservation,
    aiFrontierRadarObservation,
    videoCapabilityLabObservation,
    mcp2099AgentConsoleObservation,
    ...pendingObservations,
  ],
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
    {
      id: 'oh02-ai-frontier-radar-readme',
      name: 'AI Frontier Radar README',
      assetType: 'document',
      sourceType: 'first-party',
      licenseStatus: 'cleared',
      associatedObservationIds: ['OH-02'],
      publicationStatus: 'published',
      truthType: 'real',
      altText: {
        en: 'Commit-pinned AI Frontier Radar README source document.',
        zh: '固定提交的 AI Frontier Radar README 来源文档。',
      },
      captionTranscriptState: 'not-required',
      containsSpokenContent: false,
      usage: 'evidence',
      externalUrl:
        'https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md',
    },
    {
      id: 'oh04-video-capability-lab-readme',
      name: 'Video Capability Lab README',
      assetType: 'document',
      sourceType: 'first-party',
      licenseStatus: 'cleared',
      associatedObservationIds: ['OH-04'],
      publicationStatus: 'published',
      truthType: 'real',
      altText: {
        en: 'Commit-pinned Video Capability Lab README source document.',
        zh: '固定提交的视频能力实验室 README 来源文档。',
      },
      captionTranscriptState: 'not-required',
      containsSpokenContent: false,
      usage: 'evidence',
      externalUrl:
        'https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md',
    },
    {
      id: 'oh04-chalk-news-video-readme',
      name: 'Chalk News Video README',
      assetType: 'document',
      sourceType: 'first-party',
      licenseStatus: 'cleared',
      associatedObservationIds: ['OH-04'],
      publicationStatus: 'published',
      truthType: 'real',
      altText: {
        en: 'Commit-pinned Chalk News Video supporting README source document.',
        zh: '固定提交的 Chalk News Video 支持性 README 来源文档。',
      },
      captionTranscriptState: 'not-required',
      containsSpokenContent: false,
      usage: 'evidence',
      externalUrl:
        'https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md',
    },
    {
      id: 'oh05-mcp-2099-agent-console-readme',
      name: 'MCP 2099 Agent Console README',
      assetType: 'document',
      sourceType: 'first-party',
      licenseStatus: 'cleared',
      associatedObservationIds: ['OH-05'],
      publicationStatus: 'published',
      truthType: 'real',
      altText: {
        en: 'Commit-pinned MCP 2099 Agent Console README source document.',
        zh: '固定提交的 MCP 2099 智能体控制台 README 来源文档。',
      },
      captionTranscriptState: 'not-required',
      containsSpokenContent: false,
      usage: 'evidence',
      externalUrl:
        'https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md',
    },
  ],
};
