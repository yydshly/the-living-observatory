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
  });

  it('states the four research coordinates and the exact zero-public-observation status', () => {
    const markup = renderToStaticMarkup(<SignalLensVisualLabPage />);

    expect(markup).toContain(
      'Public observations: 0 · Research remains internal until evidence and publication review are complete.',
    );
  });
});
