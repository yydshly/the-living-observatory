import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ContentFrame } from '../../src/components/ui/ContentFrame';
import { FocusRing } from '../../src/components/ui/FocusRing';
import { ObservationMetadata } from '../../src/components/ui/ObservationMetadata';
import { ResearchSection } from '../../src/components/ui/ResearchSection';
import { SignalLabel } from '../../src/components/ui/SignalLabel';
import { SkipLinks } from '../../src/components/ui/SkipLinks';
import {
  MINIMUM_INTERACTIVE_TARGET_SIZE,
  REDUCED_MOTION_MEDIA_QUERY,
  respectsReducedMotion,
} from '../../src/lib/accessibility';

describe('foundation components', () => {
  it('renders a readable signal label with optional identifier and status text', () => {
    const markup = renderToStaticMarkup(
      createElement(SignalLabel, { label: 'Transmission', identifier: 'SIG-01', status: 'Active' }),
    );

    expect(markup).toContain('Transmission');
    expect(markup).toContain('SIG-01');
    expect(markup).toContain('Active');
    expect(markup).toContain('data-signal-label');
  });

  it('renders observation metadata as a semantic definition list with readable status and tags', () => {
    const markup = renderToStaticMarkup(
      createElement(ObservationMetadata, {
        identifier: 'OBS-01',
        status: 'Active',
        date: '2026-07-25',
        readingTimeMinutes: 6,
        tags: ['systems', 'fieldwork'],
      }),
    );

    expect(markup).toContain('<dl');
    expect(markup).toContain('Status');
    expect(markup).toContain('Active');
    expect(markup).toContain('6 min read');
    expect(markup).toContain('systems');
    expect(markup).toContain('fieldwork');
  });

  it('associates a content frame with its semantic heading', () => {
    const markup = renderToStaticMarkup(
      createElement(ContentFrame, { title: 'Reading surface' }, createElement('p', null, 'Body')),
    );

    const labelledBy = markup.match(/aria-labelledby="([^"]+)"/)?.[1];
    expect(markup).toContain('<section');
    expect(labelledBy).toBeDefined();
    expect(markup).toContain(`id="${labelledBy}"`);
    expect(markup).toContain('Reading surface');
  });

  it('uses one of the approved research-stage keys without embedding project content', () => {
    const markup = renderToStaticMarkup(
      createElement(
        ResearchSection,
        { stage: 'hypothesis', title: 'Working hypothesis', description: 'A concise description.' },
        createElement('p', null, 'Evidence'),
      ),
    );

    expect(markup).toContain('<section');
    expect(markup).toContain('data-research-stage="hypothesis"');
    expect(markup).toContain('Working hypothesis');
    expect(markup).toContain('A concise description.');
  });

  it('applies the focus treatment to its single focusable child without adding a wrapper', () => {
    const focusMarkup = renderToStaticMarkup(
      createElement(FocusRing, null, createElement('a', { href: '#content' }, 'Continue')),
    );

    expect(focusMarkup).toMatch(/<a href="#content" class="focus-ring">Continue<\/a>/);
    expect(focusMarkup).not.toContain('<span');
  });

  it('applies the focus treatment to an enabled native button', () => {
    const focusMarkup = renderToStaticMarkup(
      createElement(FocusRing, null, createElement('button', { type: 'button' }, 'Continue')),
    );

    expect(focusMarkup).toMatch(/<button type="button" class="focus-ring">Continue<\/button>/);
  });

  it('rejects a non-focusable intrinsic child', () => {
    expect(() =>
      renderToStaticMarkup(
        createElement(FocusRing, null, createElement('div', null, 'Not focusable')),
      ),
    ).toThrow('FocusRing requires a native focusable child.');
  });

  it('rejects a hidden input child', () => {
    expect(() =>
      renderToStaticMarkup(
        createElement(FocusRing, null, createElement('input', { type: 'hidden' })),
      ),
    ).toThrow('FocusRing requires a native focusable child.');
  });

  it('rejects an uppercase hidden input child', () => {
    expect(() =>
      renderToStaticMarkup(
        createElement(FocusRing, null, createElement('input', { type: 'HIDDEN' })),
      ),
    ).toThrow('FocusRing requires a native focusable child.');
  });

  it('exposes skip-navigation with usable accessible labels', () => {
    const skipMarkup = renderToStaticMarkup(
      createElement(SkipLinks, { links: [{ href: '#content', label: 'Skip to content' }] }),
    );

    expect(skipMarkup).toContain('<nav');
    expect(skipMarkup).toContain('aria-label="Skip links"');
    expect(skipMarkup).toContain('href="#content"');
    expect(skipMarkup).toContain('Skip to content');
  });

  it('publishes interaction and reduced-motion helpers without browser side effects', () => {
    expect(MINIMUM_INTERACTIVE_TARGET_SIZE).toBe(44);
    expect(REDUCED_MOTION_MEDIA_QUERY).toBe('(prefers-reduced-motion: reduce)');
    expect(respectsReducedMotion({ matches: true })).toBe(true);
    expect(respectsReducedMotion({ matches: false })).toBe(false);
    expect(respectsReducedMotion(undefined)).toBe(false);
  });
});
