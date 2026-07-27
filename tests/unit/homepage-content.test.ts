import { describe, expect, it } from 'vitest';

import {
  getHomepageContent,
  homepageContentByLocale,
  homepageLocales,
  isHomepageLocale,
} from '../../src/features/homepage/content';
import { getHomepagePublicState } from '../../src/features/homepage/publicState';

describe('homepage public content', () => {
  it('provides the approved in-page hero actions for each locale', () => {
    expect(getHomepageContent('en').hero.primaryAction).toEqual({
      label: 'Read the Method',
      href: '#method',
    });
    expect(getHomepageContent('zh').hero.secondaryAction).toEqual({
      label: '认识观察者',
      href: '#observer',
    });
  });

  it('provides the approved GitHub-only public contact', () => {
    expect(getHomepageContent('en').contact).toMatchObject({
      heading: 'Contact',
      href: 'https://github.com/yydshly',
    });
  });

  it('contains complete language-specific zero-state copy without pending content', () => {
    expect(homepageLocales).toEqual(['en', 'zh']);
    expect(isHomepageLocale('en')).toBe(true);
    expect(isHomepageLocale('zh')).toBe(true);
    expect(isHomepageLocale('fr')).toBe(false);
    expect(getHomepageContent('en').observationsZero).toEqual({
      heading: 'PUBLIC OBSERVATIONS · 0',
      body: 'No public observations yet\nThe Observatory is preparing its first public record. Current experiments remain private or under evidence review. When an observation is ready, it will appear here with its sources, limits, and next questions.',
    });
    expect(getHomepageContent('zh').fieldNotesZero).toEqual({
      sectionLabel: '现场笔记',
      heading: '暂时没有公开边界笔记',
      body: '只有当某项观测、设计决策或失败实验能够被准确、负责任地说明时，它才会被记录并发布在这里。',
    });
    expect(JSON.stringify(homepageContentByLocale)).not.toContain(
      'INTERNAL_PENDING_CONTENT_SENTINEL',
    );
  });

  it('derives only published public records for the current homepage state', () => {
    const publicState = getHomepagePublicState();

    expect(
      publicState.observations.map(({ missionId, slug, publicationStatus }) => ({
        missionId,
        slug,
        publicationStatus,
      })),
    ).toEqual([
      { missionId: 'OH-01', slug: 'desktop-girlfriend', publicationStatus: 'published' },
      { missionId: 'OH-02', slug: 'ai-frontier-radar', publicationStatus: 'published' },
      { missionId: 'OH-04', slug: 'video-capability-lab', publicationStatus: 'published' },
      {
        missionId: 'OH-05',
        slug: 'mcp-2099-agent-console',
        publicationStatus: 'published',
      },
    ]);
    expect(publicState.fieldNotes).toEqual([
      expect.objectContaining({
        id: 'FN-01-desktop-girlfriend-source-record',
        slug: 'desktop-girlfriend-source-record',
        publicationStatus: 'published',
      }),
    ]);
  });
});
