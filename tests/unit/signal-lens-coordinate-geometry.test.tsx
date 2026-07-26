import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import {
  signalLensResearchCoordinates,
  SignalLensRectangularSlit,
  SignalLensRefractedPaths,
} from '../../src/features/signal-lens/SignalLensCoordinateGeometry';

const pathData = (markup: string) =>
  [...markup.matchAll(/\sd="([^"]+)"/g)].map((match) => match[1]);

describe('Signal Lens shared coordinate geometry', () => {
  it('reuses the same slit and refracted path geometry in the hero and method transition', () => {
    const heroGeometry = renderToStaticMarkup(
      <svg>
        <SignalLensRectangularSlit />
        <SignalLensRefractedPaths location="hero" />
      </svg>,
    );
    const methodGeometry = renderToStaticMarkup(
      <svg>
        <SignalLensRectangularSlit />
        <SignalLensRefractedPaths location="method" />
      </svg>,
    );

    expect(heroGeometry.match(/<rect[^>]+>/)?.[0]).toBe(methodGeometry.match(/<rect[^>]+>/)?.[0]);
    expect(pathData(heroGeometry)).toEqual(pathData(methodGeometry));
  });

  it('keeps each refracted output identified as it continues into the method', () => {
    const heroGeometry = renderToStaticMarkup(
      <svg>
        <SignalLensRefractedPaths location="hero" />
      </svg>,
    );
    const methodGeometry = renderToStaticMarkup(
      <svg>
        <SignalLensRefractedPaths location="method" />
      </svg>,
    );
    const coordinateIds = signalLensResearchCoordinates.map((coordinate) => coordinate.id);

    expect(heroGeometry.match(/data-signal-lens-coordinate-id=/g) ?? []).toHaveLength(4);
    expect(methodGeometry.match(/data-signal-lens-coordinate-id=/g) ?? []).toHaveLength(4);
    for (const coordinateId of coordinateIds) {
      expect(heroGeometry).toContain(`data-signal-lens-coordinate-id="${coordinateId}"`);
      expect(methodGeometry).toContain(`data-signal-lens-coordinate-id="${coordinateId}"`);
    }
  });
});
