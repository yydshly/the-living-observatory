export const signalLensResearchCoordinates = [
  { id: 'presence', label: 'Presence', d: 'M 509 32 L 420 124 L 172 300' },
  { id: 'perception', label: 'Perception', d: 'M 535 32 L 502 148 L 424 300' },
  { id: 'expression', label: 'Expression', d: 'M 585 32 L 620 148 L 696 300' },
  { id: 'agency', label: 'Agency', d: 'M 611 32 L 700 124 L 948 300' },
] as const;

export type SignalLensCoordinateLayout = 'desktop' | 'medium' | 'mobile';

const opticalContract = {
  desktop: {
    heroViewBox: '0 0 1440 144',
    methodViewBox: '0 0 1120 320',
    heroStarts: [769, 916, 1074, 1220],
    heroEnds: [160, 446, 732, 1018],
    heroStartY: -17,
    methodStarts: [0, 286, 572, 858],
  },
  medium: {
    heroViewBox: '0 0 1024 144',
    methodViewBox: '0 0 880 320',
    heroStarts: [499, 640, 793, 934],
    heroEnds: [72, 298, 524, 750],
    heroStartY: -13,
    methodStarts: [0, 226, 452, 678],
  },
  mobile: {
    heroViewBox: '0 0 390 128',
    methodViewBox: '0 0 390 280',
    heroStarts: [141.35, 217.49, 299.72, 375.86],
    heroEnds: [378, 378, 378, 378],
    heroStartY: -357.44,
    methodStarts: [378, 378, 378, 378],
  },
} as const;

export const signalLensOpticalContract = opticalContract;

export function SignalLensRectangularSlit({ location = 'hero' }: { location?: 'hero' | 'method' }) {
  return location === 'method' ? (
    <rect data-signal-lens-transition-slit height="32" width="102" x="509" y="0" />
  ) : (
    <rect height="32" width="102" x="509" y="0" />
  );
}

export function SignalLensRefractedPaths({ location }: { location: 'hero' | 'method' }) {
  return signalLensResearchCoordinates.map((coordinate) => (
    <path
      {...(location === 'hero'
        ? { 'data-coordinate-path': true, 'aria-label': coordinate.label }
        : { 'data-signal-lens-transition-path': true })}
      data-signal-lens-coordinate-id={coordinate.id}
      d={coordinate.d}
      key={coordinate.id}
    />
  ));
}

export function SignalLensHandoffPaths({ layout }: { layout: SignalLensCoordinateLayout }) {
  const contract = opticalContract[layout];

  return signalLensResearchCoordinates.map((coordinate, index) => (
    <path
      data-signal-lens-coordinate-id={coordinate.id}
      data-signal-lens-handoff-path
      d={
        layout === 'mobile'
          ? `M ${contract.heroStarts[index]} ${contract.heroStartY} H ${contract.heroEnds[index]} V 128`
          : `M ${contract.heroStarts[index]} ${contract.heroStartY} L ${contract.heroEnds[index]} 144`
      }
      key={coordinate.id}
    />
  ));
}

export function SignalLensMethodPaths({ layout }: { layout: SignalLensCoordinateLayout }) {
  const contract = opticalContract[layout];

  return signalLensResearchCoordinates.map((coordinate, index) => (
    <path
      data-signal-lens-coordinate-id={coordinate.id}
      {...(layout === 'mobile'
        ? { 'data-signal-lens-mobile-convergence-path': true }
        : { 'data-signal-lens-transition-path': true })}
      d={
        layout === 'mobile'
          ? `M ${contract.methodStarts[index]} 0 H ${contract.methodStarts[index] - 1} H ${contract.methodStarts[index]}`
          : `M ${contract.methodStarts[index]} 0 V 300`
      }
      key={coordinate.id}
    />
  ));
}
