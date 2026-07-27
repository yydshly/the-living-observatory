import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import SignalLensVisualLabPage from '../../app/visual-lab/signal-lens/page';

describe('Signal Lens research coordinates', () => {
  it('places the approved method reading after the first-screen instrument', () => {
    const markup = renderToStaticMarkup(<SignalLensVisualLabPage />);

    const heroIndex = markup.indexOf('data-signal-lens-hero');
    const methodIndex = markup.indexOf('data-signal-lens-research-coordinates');

    expect(heroIndex).toBeGreaterThanOrEqual(0);
    expect(methodIndex).toBeGreaterThan(heroIndex);
    expect(markup).toContain('id="signal-lens-method"');
    expect(markup).toContain('Living with Intelligence');
    expect(markup).toContain('Build to Understand');

    const methodMarkup = markup.slice(methodIndex);

    expect(methodMarkup.match(/data-signal-lens-research-coordinate="true"/g) ?? []).toHaveLength(
      4,
    );
    expect(methodMarkup).toContain('data-signal-lens-transition-slit');
    expect(methodMarkup).toContain('data-signal-lens-transition-slit-edge');
    expect(methodMarkup).toContain('data-signal-lens-coordinate-axis');
    expect(methodMarkup.match(/data-signal-lens-transition-path="true"/g) ?? []).toHaveLength(8);
    expect(
      methodMarkup.match(/data-signal-lens-mobile-coordinate-connection="true"/g) ?? [],
    ).toHaveLength(4);
    expect(methodMarkup).toContain('data-signal-lens-mobile-observation-axis');

    for (const coordinateId of ['presence', 'perception', 'expression', 'agency']) {
      expect(methodMarkup).toContain(`data-signal-lens-coordinate-id="${coordinateId}"`);
    }
  });

  it('states the approved method, exact coordinates, and exact zero-public-observation status', () => {
    const markup = renderToStaticMarkup(<SignalLensVisualLabPage />);

    expect(markup).toContain(
      'Notice a signal → frame a human question → build an experiment → publish only supported observations.',
    );
    expect(markup).toContain('>Presence<');
    expect(markup).toContain('>Perception<');
    expect(markup).toContain('>Expression<');
    expect(markup).toContain('>Agency<');
    expect(markup).toContain(
      'Public observations: 0 · Research remains internal until evidence and publication review are complete.',
    );
  });

  it('keeps the method reading free from project, pending, and card content', () => {
    const markup = renderToStaticMarkup(<SignalLensVisualLabPage />);
    const methodMarkup = markup.slice(markup.indexOf('data-signal-lens-research-coordinates'));

    expect(methodMarkup).not.toContain('<article');
    expect(methodMarkup).not.toMatch(/project|pending|card/iu);
  });
});
