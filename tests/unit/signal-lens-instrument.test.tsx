import fs from 'node:fs';
import path from 'node:path';

import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SignalLensInstrument } from '../../src/features/signal-lens/SignalLensInstrument';

const coordinateNames = ['Presence', 'Perception', 'Expression', 'Agency'];
const instrumentCssPath = path.resolve(
  __dirname,
  '../../src/features/signal-lens/SignalLensInstrument.module.css',
);

type InstrumentElement = ReactElement<Record<string, unknown>>;

const collectElements = (node: ReactNode): InstrumentElement[] => {
  if (!isValidElement<Record<string, unknown>>(node)) {
    return [];
  }

  return [
    node,
    ...Children.toArray(node.props.children as ReactNode).flatMap((child) =>
      collectElements(child),
    ),
  ];
};

const elementsWithTag = (elements: InstrumentElement[], tag: string) =>
  elements.filter((element) => element.type === tag);

describe('Signal Lens instrument', () => {
  it('renders a calibrated physical assembly without generic visual fallbacks', () => {
    const elements = collectElements(SignalLensInstrument());
    const instrument = elements.find((element) => element.props['data-signal-lens-instrument']);

    expect(instrument?.props['data-instrument-state']).toBe('calibrated');
    expect(instrument?.props['aria-describedby']).toBe('signal-lens-coordinate-readings');
    expect(
      elements.find((element) => element.props['data-instrument-part'] === 'asymmetric-yoke')
        ?.props['aria-label'],
    ).toBe('Asymmetric optical yoke');
    expect(
      elements.find((element) => element.props['data-instrument-part'] === 'rectangular-slit')
        ?.props['aria-label'],
    ).toBe('Rectangular signal slit');
    expect(elementsWithTag(elements, 'canvas')).toHaveLength(0);
    expect(elementsWithTag(elements, 'image')).toHaveLength(0);
    expect(elementsWithTag(elements, 'circle')).toHaveLength(0);
    expect(elementsWithTag(elements, 'animate')).toHaveLength(0);
    expect(elementsWithTag(elements, 'animateTransform')).toHaveLength(0);
  });

  it('keeps rendered markup free of nested orb and primitive fallbacks', () => {
    const markup = renderToStaticMarkup(<SignalLensInstrument />);

    expect(markup).not.toContain('data-visual-fallback="orb"');
    expect(markup).not.toMatch(/<canvas\b/i);
    expect(markup).not.toMatch(/<image\b/i);
    expect(markup).not.toMatch(/<circle\b/i);
  });

  it('renders four offset optical plates with stable labels', () => {
    const elements = collectElements(SignalLensInstrument());
    const plates = elements.filter((element) => element.props['data-optical-plate']);

    expect(plates).toHaveLength(4);
    expect(plates.map((plate) => plate.props['aria-label'])).toEqual([
      'Optical plate A',
      'Optical plate B',
      'Optical plate C',
      'Optical plate D',
    ]);
  });

  it('describes the four approved coordinate readings outside the flattened SVG image', () => {
    const elements = collectElements(SignalLensInstrument());
    const coordinatePaths = elements.filter((element) => element.props['data-coordinate-path']);
    const coordinateList = elements.find(
      (element) => element.type === 'ul' && element.props.id === 'signal-lens-coordinate-readings',
    );
    const coordinateReadings = elements.filter(
      (element) => element.props['data-coordinate-reading'],
    );

    expect(coordinatePaths).toHaveLength(4);
    expect(coordinatePaths.map((coordinate) => coordinate.props['aria-label'])).toEqual(
      coordinateNames,
    );
    expect(coordinateList?.props['aria-label']).toBe('Coordinate readings');
    expect(coordinateReadings.map((reading) => reading.props.children)).toEqual(coordinateNames);
  });

  it('does not use a radial-gradient fallback in the instrument CSS', () => {
    expect(fs.readFileSync(instrumentCssPath, 'utf8')).not.toMatch(/radial-gradient\s*\(/i);
  });
});
