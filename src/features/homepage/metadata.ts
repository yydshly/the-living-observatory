import type { Metadata } from 'next';

import type { HomepageLocale } from './content';

const homepageMetadata: Record<HomepageLocale, Pick<Metadata, 'title' | 'description'>> = {
  en: {
    title: 'The Living Observatory — Living with Intelligence',
    description: 'Observe where intelligence meets everyday life.',
  },
  zh: {
    title: '生活观测站 — 与智能共同生活',
    description: '观察智能如何改变在场、感知、表达与行动。',
  },
};

export function buildHomepageMetadata(locale: HomepageLocale): Metadata {
  const path = `/${locale}`;

  return {
    ...homepageMetadata[locale],
    alternates: {
      canonical: path,
      languages: { en: '/en', 'zh-CN': '/zh' },
    },
  };
}
