import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SignalLensOpticalAssembly } from '../../src/features/signal-lens/SignalLensOpticalAssembly';

describe('Signal Lens optical assembly', () => {
  it('renders the optical assembly without diagnostics for public callers', () => {
    const publicMarkup = renderToStaticMarkup(
      <SignalLensOpticalAssembly
        calibrated
        composition="hero"
        showDiagnostics={false}
        showFilament
        showOutputPaths
        showScan={false}
      />,
    );

    expect(publicMarkup).toContain('data-instrument-part="asymmetric-yoke"');
    expect(publicMarkup.match(/data-optical-plate/g)).toHaveLength(4);
    expect(publicMarkup).toContain('data-instrument-part="rectangular-slit"');
    expect(publicMarkup).toContain('data-signal-lens-entrance="complete"');
    expect(publicMarkup).toMatch(/slitCalibration/);
    expect(publicMarkup).not.toMatch(/PLATE [A-D]|Y-18|X\+42|R\.04|0 \/ 0|SIGNAL SLIT|YOKE \/ 01/);
  });
});
