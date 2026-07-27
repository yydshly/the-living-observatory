import { describe, expect, it } from 'vitest';

import { buildHomepageMetadata } from '../../src/features/homepage/metadata';

describe('homepage metadata', () => {
  it.each([
    [
      'en',
      'The Living Observatory — Living with Intelligence',
      'Observe where intelligence meets everyday life.',
      '/en',
    ],
    ['zh', '生活观测站 — 与智能共同生活', '观察智能如何改变在场、感知、表达与行动。', '/zh'],
  ] as const)('builds localized metadata for %s', (locale, title, description, canonical) => {
    expect(buildHomepageMetadata(locale)).toMatchObject({ title, description });
    expect(buildHomepageMetadata(locale).alternates).toEqual({
      canonical,
      languages: { en: '/en', 'zh-CN': '/zh' },
    });
  });

  it.each(['en', 'zh'] as const)(
    'keeps %s Homepage metadata generic and free of pending or record-specific claims',
    (locale) => {
      const metadata = buildHomepageMetadata(locale);
      const serialized = JSON.stringify(metadata);

      expect(metadata.alternates?.canonical).toBe(`/${locale}`);
      expect(serialized).not.toMatch(
        /Voice Chamber|AI Frontier Radar|Video Capability Lab|MCP 2099 Agent Console/i,
      );
    },
  );
});
