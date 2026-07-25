import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SignalLensInstrument } from '../../src/features/signal-lens/SignalLensInstrument';

describe('Signal Lens instrument', () => {
  it('renders the labelled asymmetric physical assembly instead of an orb or canvas fallback', () => {
    const markup = renderToStaticMarkup(createElement(SignalLensInstrument));

    expect(markup).toContain('data-signal-lens-instrument');
    expect(markup).toContain('aria-label="Signal Lens optical instrument"');
    expect(markup).toContain('data-instrument-part="asymmetric-yoke"');
    expect(markup).toContain('aria-label="Asymmetric optical yoke"');
    expect(markup).toContain('data-instrument-part="rectangular-slit"');
    expect(markup).toContain('aria-label="Rectangular signal slit"');
    expect(markup).not.toContain('<canvas');
    expect(markup).not.toContain('<image');
    expect(markup).not.toContain('data-visual-fallback="orb"');
  });

  it('renders four offset optical plates with stable labels', () => {
    const markup = renderToStaticMarkup(createElement(SignalLensInstrument));

    expect([...markup.matchAll(/data-optical-plate/g)]).toHaveLength(4);
    expect(markup).toContain('aria-label="Optical plate A"');
    expect(markup).toContain('aria-label="Optical plate B"');
    expect(markup).toContain('aria-label="Optical plate C"');
    expect(markup).toContain('aria-label="Optical plate D"');
  });

  it('exposes four measured coordinate paths with named readings', () => {
    const markup = renderToStaticMarkup(createElement(SignalLensInstrument));

    expect([...markup.matchAll(/data-coordinate-path/g)]).toHaveLength(4);
    expect(markup).toContain('aria-label="Origin vector"');
    expect(markup).toContain('aria-label="Parallax baseline"');
    expect(markup).toContain('aria-label="Refraction trace"');
    expect(markup).toContain('aria-label="Readout tangent"');
  });
});
