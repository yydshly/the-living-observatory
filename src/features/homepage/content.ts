export const homepageLocales = ['en', 'zh'] as const;

export type HomepageLocale = (typeof homepageLocales)[number];

type HomepageAnchor = `#${string}`;

export type HomepageContent = {
  locale: HomepageLocale;
  navigation: readonly { href: HomepageAnchor; label: string }[];
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryAction: { label: string; href: '#method' };
    secondaryAction: { label: string; href: '#observer' };
    figureDescription: string;
  };
  proposition: { heading: string; body: string };
  coordinates: readonly {
    id: 'presence' | 'perception' | 'expression' | 'agency';
    index: '01' | '02' | '03' | '04';
    label: string;
    description: string;
  }[];
  method: { heading: string; steps: readonly [string, string, string, string] };
  observations: { heading: string; recordLinkLabel: string };
  observationsZero: { heading: string; body: string };
  fieldNotes: { sectionLabel: string; heading: string; recordLinkLabel: string };
  fieldNotesZero: { sectionLabel: string; heading: string; body: string };
  observer: { heading: string; body: string; supportingLabel: string };
  contact: {
    heading: string;
    body: string;
    linkLabel: string;
    href: 'https://github.com/yydshly';
  };
  footer: string;
};

const publicGithubUrl = 'https://github.com/yydshly' as const;

export const homepageContentByLocale: Record<HomepageLocale, HomepageContent> = {
  en: {
    locale: 'en',
    navigation: [
      { href: '#method', label: 'Method' },
      { href: '#status', label: 'Status' },
      { href: '#field-notes', label: 'Field Notes' },
      { href: '#observer', label: 'Observer' },
      { href: '#contact', label: 'Contact' },
    ],
    hero: {
      eyebrow: 'THE LIVING OBSERVATORY · LIVING WITH INTELLIGENCE',
      headline: 'Observe where intelligence meets everyday life.',
      subtitle:
        'I build AI experiments to understand how intelligence changes presence, perception, expression, and agency.',
      primaryAction: { label: 'Read the Method', href: '#method' },
      secondaryAction: { label: 'About the Observer', href: '#observer' },
      figureDescription:
        'Signal Lens with an asymmetric yoke, eccentric rectangular slit, four offset plates, one incoming signal, and four outgoing research paths.',
    },
    proposition: {
      heading: 'Living with Intelligence',
      body: 'A continuing inquiry into what changes when intelligence becomes part of ordinary life.',
    },
    coordinates: [
      {
        id: 'presence',
        index: '01',
        label: 'Presence / 在场',
        description: 'How intelligence becomes an ongoing presence in daily life.',
      },
      {
        id: 'perception',
        index: '02',
        label: 'Perception / 感知',
        description: 'How intelligence changes what we notice and how we understand change.',
      },
      {
        id: 'expression',
        index: '03',
        label: 'Expression / 表达',
        description: 'How intelligence expands the ways emotion and story can be expressed.',
      },
      {
        id: 'agency',
        index: '04',
        label: 'Agency / 行动',
        description:
          'How intelligence moves from response toward action while human control stays visible.',
      },
    ],
    method: {
      heading: 'Build to Understand',
      steps: [
        'Notice a signal',
        'Frame a human question',
        'Build an experiment',
        'Publish only supported observations',
      ],
    },
    observations: {
      heading: 'Public Observations',
      recordLinkLabel: 'Read observation',
    },
    observationsZero: {
      heading: 'PUBLIC OBSERVATIONS · 0',
      body: 'No public observations yet\nThe Observatory is preparing its first public record. Current experiments remain private or under evidence review. When an observation is ready, it will appear here with its sources, limits, and next questions.',
    },
    fieldNotes: {
      sectionLabel: 'Field Notes',
      heading: 'Published Field Notes',
      recordLinkLabel: 'Read field note',
    },
    fieldNotesZero: {
      sectionLabel: 'Field Notes',
      heading: 'No field notes published yet',
      body: 'Notes will appear here when an observation, design decision, or failed experiment can be shared accurately and responsibly.',
    },
    observer: {
      heading: 'About Observer',
      body: 'I am a software engineer and independent creator exploring how intelligence changes everyday life. Instead of predicting the future from a distance, I build experiments that make emerging relationships with AI tangible enough to observe.',
      supportingLabel: 'Independent AI Creator · Build to Understand',
    },
    contact: {
      heading: 'Contact',
      body: 'If you are exploring similar questions, open a channel.',
      linkLabel: 'GitHub',
      href: publicGithubUrl,
    },
    footer: 'THE LIVING OBSERVATORY · LIVING WITH INTELLIGENCE',
  },
  zh: {
    locale: 'zh',
    observations: {
      heading: '\u516c\u5f00\u89c2\u5bdf',
      recordLinkLabel: '\u9605\u8bfb\u89c2\u5bdf\u8bb0\u5f55',
    },
    fieldNotes: {
      sectionLabel: '\u73b0\u573a\u7b14\u8bb0',
      heading: '\u5df2\u53d1\u5e03\u7684\u73b0\u573a\u7b14\u8bb0',
      recordLinkLabel: '\u9605\u8bfb\u73b0\u573a\u7b14\u8bb0',
    },
    navigation: [
      { href: '#method', label: '方法' },
      { href: '#status', label: '状态' },
      { href: '#field-notes', label: '现场笔记' },
      { href: '#observer', label: '观察者' },
      { href: '#contact', label: '联系' },
    ],
    hero: {
      eyebrow: 'THE LIVING OBSERVATORY · 与智能共同生活',
      headline: '观察智能与日常生活相遇的地方。',
      subtitle: '我通过构建 AI 实验，理解智能如何改变在场、感知、表达与行动。',
      primaryAction: { label: '了解观察方法', href: '#method' },
      secondaryAction: { label: '认识观察者', href: '#observer' },
      figureDescription:
        '信号透镜由非对称轭架、偏心矩形狭缝、四块错位板层、一束输入信号和四条输出研究路径构成。',
    },
    proposition: {
      heading: '与智能共同生活',
      body: '持续观察：当智能进入日常生活，什么正在发生改变。',
    },
    coordinates: [
      {
        id: 'presence',
        index: '01',
        label: 'Presence / 在场',
        description: '智能如何在日常生活中形成持续的在场。',
      },
      {
        id: 'perception',
        index: '02',
        label: 'Perception / 感知',
        description: '智能如何改变我们注意什么，以及如何理解变化。',
      },
      {
        id: 'expression',
        index: '03',
        label: 'Expression / 表达',
        description: '智能如何扩展情绪与故事的表达方式。',
      },
      {
        id: 'agency',
        index: '04',
        label: 'Agency / 行动',
        description: '智能如何从回应走向行动，同时让人的控制保持清晰。',
      },
    ],
    method: {
      heading: '通过构建来理解',
      steps: ['发现信号', '提出人的问题', '构建实验', '只发布有证据支持的观察'],
    },
    observationsZero: {
      heading: '公开观察 · 0',
      body: '暂时没有公开观测记录\n观测站正在整理第一份可公开档案。当前实验仍处于私有阶段或证据审核中；当一项观测准备完成后，它将连同来源、能力边界与下一步问题一起出现在这里。',
    },
    fieldNotesZero: {
      sectionLabel: '现场笔记',
      heading: '暂时没有公开边界笔记',
      body: '只有当某项观测、设计决策或失败实验能够被准确、负责任地说明时，它才会被记录并发布在这里。',
    },
    observer: {
      heading: '关于观察者',
      body: '我是一名软件工程师和独立创作者，探索智能如何改变日常生活。与其从远处预测未来，我更愿意构建实验，让人与 AI 正在形成的关系变得可感、可见、可观察。',
      supportingLabel: '独立 AI 创作者 · 通过构建来理解',
    },
    contact: {
      heading: '联系',
      body: '如果你也在探索相似的问题，欢迎与我建立联系。',
      linkLabel: 'GitHub',
      href: publicGithubUrl,
    },
    footer: 'THE LIVING OBSERVATORY · 与智能共同生活',
  },
};

export function isHomepageLocale(value: string): value is HomepageLocale {
  return homepageLocales.includes(value as HomepageLocale);
}

export function getHomepageContent(locale: HomepageLocale): HomepageContent {
  return homepageContentByLocale[locale];
}
