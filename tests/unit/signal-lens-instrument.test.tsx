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

  const children =
    typeof node.type === 'function'
      ? [node.type(node.props)]
      : Children.toArray(node.props.children as ReactNode);

  return [
    node,
    ...children.flatMap((child) => collectElements(child)),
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

  it('separates structural weight, plate occlusion, slit depth, and local grid treatment', () => {
    const elements = collectElements(SignalLensInstrument());
    const plates = elements.filter((element) => element.props['data-optical-plate']);
    const slitParts = elements.filter((element) => element.props['data-slit-part']);

    expect(
      elements
        .filter((element) => element.props['data-material-weight'])
        .map((element) => element.props['data-material-weight']),
    ).toEqual(expect.arrayContaining(['heavy', 'medium', 'light']));
    expect(elements.filter((element) => element.props['data-plate-contact-shadow'])).toHaveLength(
      4,
    );
    expect(elements.filter((element) => element.props['data-plate-surface'])).toHaveLength(4);
    expect(plates.filter((plate) => plate.props['data-focal-plane'] === 'rear')).toHaveLength(2);
    expect(
      plates.every((plate) => {
        const children = Children.toArray(plate.props.children as ReactNode) as InstrumentElement[];
        const shadowIndex = children.findIndex((child) => child.props['data-plate-contact-shadow']);
        const surfaceIndex = children.findIndex((child) => child.props['data-plate-surface']);

        return shadowIndex >= 0 && surfaceIndex > shadowIndex;
      }),
    ).toBe(true);
    expect(slitParts.map((part) => part.props['data-slit-part'])).toEqual([
      'metal-frame',
      'recessed-chamber',
      'depth-edge',
    ]);
    expect(
      elements.find((element) => element.props['data-instrument-part'] === 'lens-grid-attenuation'),
    ).toBeDefined();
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
    expect(
      elements.find((element) => element.props['data-instrument-part'] === 'coordinate-labels')
        ?.type,
    ).toBe('ul');
    expect(coordinateReadings.map((reading) => reading.props.children)).toEqual(coordinateNames);
  });

  it('puts the public observation count on an independent telemetry row', () => {
    const elements = collectElements(SignalLensInstrument());
    const telemetry = elements.find(
      (element) => element.props['data-instrument-part'] === 'public-telemetry',
    );

    expect(telemetry?.type).toBe('p');
    expect(telemetry?.props.children).toBe('PUBLIC OBSERVATIONS 路 0');
  });

  it('synchronizes public telemetry and removes transient diagnostics from the stable frame', () => {
    const coordinatesMarkup = renderToStaticMarkup(<SignalLensInstrument phase="coordinates" />);
    const calibrationMarkup = renderToStaticMarkup(<SignalLensInstrument phase="calibration" />);
    const completeMarkup = renderToStaticMarkup(<SignalLensInstrument phase="complete" />);

    expect(coordinatesMarkup.match(/data-coordinate-reading/g)).toHaveLength(4);
    expect(coordinatesMarkup).toContain('PUBLIC OBSERVATIONS 路 0');

    for (const label of [
      'PLATE A',
      'PLATE B',
      'PLATE C',
      'PLATE D',
      'Y-18',
      'X+42',
      'R.04',
      '0 / 0',
    ]) {
      expect(calibrationMarkup).toContain(`>${label}</text>`);
      expect(completeMarkup).not.toContain(`>${label}</text>`);
    }

    expect(completeMarkup.match(/data-plate-surface/g)).toHaveLength(4);
    expect(completeMarkup).toContain('data-instrument-part="asymmetric-yoke"');
    expect(completeMarkup).toContain('data-instrument-part="rectangular-slit"');
    expect(completeMarkup).toContain('YOKE / 01');
    expect(completeMarkup).toContain('SIGNAL SLIT');
    expect(completeMarkup.match(/data-coordinate-reading/g)).toHaveLength(4);
    expect(completeMarkup).toContain('PUBLIC OBSERVATIONS 路 0');
  });

  it('does not use a radial-gradient fallback in the instrument CSS', () => {
    expect(fs.readFileSync(instrumentCssPath, 'utf8')).not.toMatch(/radial-gradient\s*\(/i);
  });
});
