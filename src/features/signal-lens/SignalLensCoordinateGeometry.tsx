export const signalLensResearchCoordinates = [
  { id: 'presence', label: 'Presence', d: 'M 509 32 L 420 124 L 172 300' },
  { id: 'perception', label: 'Perception', d: 'M 535 32 L 502 148 L 424 300' },
  { id: 'expression', label: 'Expression', d: 'M 585 32 L 620 148 L 696 300' },
  { id: 'agency', label: 'Agency', d: 'M 611 32 L 700 124 L 948 300' },
] as const;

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
