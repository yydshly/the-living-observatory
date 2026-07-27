import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getPublicFieldNoteBySlug, getPublicObservationBySlug } from '../../src/content/access';
import { PublicFieldNotePage } from '../../src/features/public-content/PublicFieldNotePage';
import { PublicObservationPage } from '../../src/features/public-content/PublicObservationPage';

describe('public source-document pages', () => {
  it('renders the published Observation as an accessible bilingual source record', () => {
    const observation = getPublicObservationBySlug('desktop-girlfriend');

    expect(observation).toBeDefined();

    const markup = renderToStaticMarkup(<PublicObservationPage observation={observation!} />);

    expect(markup).toContain('data-route-shell="public-observation"');
    expect(markup).toContain('aria-label="Source record"');
    expect(markup).toContain('lang="en"');
    expect(markup).toContain('lang="zh-CN"');
    expect(markup).toContain('Signal');
    expect(markup).toContain('Next Unknown');
    expect(markup).toContain('View source');
    expect(markup).toContain(
      'aria-label="View source: View the reviewed README source (opens external source in a new tab)"',
    );
    expect(markup).toContain('bf0de178d258357b1aa88d3151c4bb8ebc7bb797');
    expect(
      [...markup.matchAll(/data-observation-section="([^"]+)"/g)].map((match) => match[1]),
    ).toEqual([
      'signal',
      'question',
      'hypothesis',
      'experiment',
      'experience',
      'discovery',
      'nextUnknown',
      'signal',
      'question',
      'hypothesis',
      'experiment',
      'experience',
      'discovery',
      'nextUnknown',
    ]);
    expect(markup).not.toMatch(/revenue|adoption|screenshot/i);
    expect(markup).not.toMatch(/<(?:img|video|audio)\b/i);
  });

  it.each([
    [
      'ai-frontier-radar',
      'AI Frontier Radar',
      'bcbcf66adbd6fbd17ce922498ded37af303de823',
      'oh02-ai-frontier-radar-readme',
      /global coverage|all AI news|public SaaS|continuous monitoring|user adoption|business value|reliability/i,
    ],
    [
      'video-capability-lab',
      'Video Capability Lab',
      'edd3c22d777c32fd67c4028483297c31995e0a3b',
      'oh04-video-capability-lab-readme',
      /AI MV|all eight routes are real|production-quality|real-news|(?:uses|includes|implements) (?:LLM|TTS|digital-human)|multiple topics/i,
    ],
    [
      'mcp-2099-agent-console',
      'MCP 2099 Agent Console',
      '2c9a399513b00e5c250e8e363207af97538d4c6b',
      'oh05-mcp-2099-agent-console-readme',
      /live backend|production platform|customer|operational reliability|deployed/i,
    ],
  ])(
    'renders %s as a bilingual, source-bound public observation',
    (slug, title, commitSha, heroAssetId, prohibitedClaim) => {
      const observation = getPublicObservationBySlug(slug);

      expect(observation).toMatchObject({
        readiness: 'ready',
        projectStatus: 'active',
        publicationStatus: 'published',
        publicationDate: '2026-07-27',
        heroAssetId,
        evidenceAssetIds: expect.arrayContaining([heroAssetId]),
        relatedFieldNoteIds: [],
      });
      expect(observation?.projectName.en).toBe(title);
      expect(observation?.projectName.zh).toMatch(/[\u4e00-\u9fff]/);
      expect(observation?.projectDescription.en).toBeTruthy();
      expect(observation?.projectDescription.zh).toMatch(/[\u4e00-\u9fff]/);
      expect(observation?.coreQuestion.en).toBeTruthy();
      expect(observation?.coreQuestion.zh).toMatch(/[\u4e00-\u9fff]/);
      expect(Object.keys(observation?.sections ?? {})).toEqual([
        'signal',
        'question',
        'hypothesis',
        'experiment',
        'experience',
        'discovery',
        'nextUnknown',
      ]);
      expect(observation?.externalLinks.every(({ url }) => /^https:\/\//.test(url))).toBe(true);
      expect(observation?.externalLinks.some(({ url }) => url.includes(commitSha))).toBe(true);

      const markup = renderToStaticMarkup(<PublicObservationPage observation={observation!} />);

      expect(markup).toContain(title);
      expect(markup).toContain('lang="en"');
      expect(markup).toContain('lang="zh-CN"');
      expect(markup).toContain(commitSha);
      expect(markup).not.toMatch(prohibitedClaim);
    },
  );

  it('renders OH-04 primary and supporting source links as a distinct accessible list', () => {
    const observation = getPublicObservationBySlug('video-capability-lab');

    const markup = renderToStaticMarkup(<PublicObservationPage observation={observation!} />);

    expect(markup).toContain('data-observation-source-links="true"');
    expect([...markup.matchAll(/data-observation-source-link="true"/g)]).toHaveLength(2);
    expect(markup).toContain(
      'aria-label="View source: View the primary README source (opens external source in a new tab)"',
    );
    expect(markup).toContain(
      'aria-label="View source: View the supporting README source (opens external source in a new tab)"',
    );
  });

  it('renders the published Field Note as an accessible bilingual source record', () => {
    const note = getPublicFieldNoteBySlug('desktop-girlfriend-source-record');

    expect(note).toBeDefined();

    const markup = renderToStaticMarkup(<PublicFieldNotePage note={note!} />);

    expect(markup).toContain('data-route-shell="public-field-note"');
    expect(markup).toContain('aria-label="Source record"');
    expect(markup).toContain('lang="en"');
    expect(markup).toContain('lang="zh-CN"');
    expect(markup).toContain('View source');
    expect(markup).toContain(
      'aria-label="View source: commit-pinned README (opens external source in a new tab)"',
    );
    expect(markup).toContain('bf0de178d258357b1aa88d3151c4bb8ebc7bb797');
    expect(markup).not.toMatch(/revenue|adoption|screenshot/i);
    expect(markup).not.toMatch(/<(?:img|video|audio)\b/i);
  });
});
