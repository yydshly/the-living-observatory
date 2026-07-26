import styles from './SignalLensInstrument.module.css';
import {
  SignalLensRectangularSlit,
  SignalLensRefractedPaths,
  signalLensResearchCoordinates,
} from './SignalLensCoordinateGeometry';
import { hasSignalLensReachedPhase, type SignalLensEntrancePhase } from './signalLensEntrance';

const opticalPlates = [
  { id: 'a', label: 'Optical plate A', points: '306,216 414,188 466,338 354,366' },
  { id: 'b', label: 'Optical plate B', points: '367,181 483,158 531,315 411,340' },
  { id: 'c', label: 'Optical plate C', points: '436,212 550,190 597,334 480,358' },
  { id: 'd', label: 'Optical plate D', points: '500,247 607,228 645,361 535,382' },
] as const;

export function SignalLensInstrument({
  composition,
  phase = 'complete',
}: {
  composition?: 'hero';
  phase?: SignalLensEntrancePhase;
} = {}) {
  const hasFilament = hasSignalLensReachedPhase(phase, 'filament');
  const hasCoordinates = hasSignalLensReachedPhase(phase, 'coordinates');

  return (
    <figure
      className={styles.instrument}
      data-instrument-state={phase === 'complete' ? 'calibrated' : 'capturing'}
      data-signal-lens-instrument
      aria-describedby="signal-lens-coordinate-readings"
      aria-labelledby="signal-lens-instrument-caption"
    >
      <svg
        className={styles.diagram}
        preserveAspectRatio={composition === 'hero' ? 'none' : undefined}
        viewBox="0 0 860 620"
        role="img"
        aria-label="Signal Lens optical instrument"
      >
        <title>Calibrated Signal Lens optical instrument</title>
        <g
          className={styles.referenceGrid}
          data-instrument-part="reference-grid"
          data-material-weight="light"
          aria-hidden="true"
        >
          <path d="M 75 118 H 784 M 75 241 H 784 M 75 364 H 784 M 75 487 H 784" />
          <path d="M 142 76 V 544 M 320 76 V 544 M 498 76 V 544 M 676 76 V 544" />
        </g>
        <path
          className={styles.gridAttenuation}
          data-instrument-part="lens-grid-attenuation"
          aria-hidden="true"
          d="M 157 469 L 187 208 L 271 124 L 444 93 L 680 185 L 724 420 L 639 500 Z"
        />

        <g
          className={styles.yoke}
          data-instrument-part="asymmetric-yoke"
          data-material-weight="heavy"
          aria-label="Asymmetric optical yoke"
        >
          <path d="M 157 469 L 187 208 L 271 124 L 444 93 L 680 185 L 724 420 L 639 500" />
          <path d="M 187 208 L 274 314 L 533 389 L 724 420" />
          <path d="M 157 469 L 361 516 L 639 500" />
          <path d="M 271 124 L 325 243" />
          <path d="M 680 185 L 611 271" />
          <text x="130" y="192">
            YOKE / 01
          </text>
        </g>

        <g
          className={styles.coordinatePaths}
          data-material-weight="light"
          fill="none"
          transform="translate(-108 276)"
        >
          {SignalLensRefractedPaths({ location: 'hero' })}
        </g>

        {hasFilament ? (
          <g data-instrument-part="signal-filament" aria-hidden="true">
            <path d="M 836 80 L 538 292" />
            <path d="M 503 292 L 568 427" />
          </g>
        ) : null}

        <g className={styles.plates} data-material-weight="light">
          {opticalPlates.map((plate, index) => (
            <g
              key={plate.id}
              data-optical-plate
              data-focal-plane={index < 2 ? 'rear' : 'front'}
              aria-label={plate.label}
            >
              <polygon
                className={styles.plateContactShadow}
                data-plate-contact-shadow
                points={plate.points}
                transform="translate(2 3)"
              />
              <polygon className={styles.plateSurface} data-plate-surface points={plate.points} />
              <text x={337 + index * 64} y={176 + index * 18}>
                PLATE {plate.id.toUpperCase()}
              </text>
            </g>
          ))}
        </g>

        <g transform="translate(-108 276)">
          <g
            className={styles.signalSlit}
            data-instrument-part="rectangular-slit"
            data-material-weight="medium"
            aria-label="Rectangular signal slit"
          >
            <path
              className={styles.slitFrame}
              data-slit-part="metal-frame"
              d="M 503 -6 H 617 V 38 H 503 Z"
            />
            <g data-slit-part="recessed-chamber">
              <SignalLensRectangularSlit />
            </g>
            <path
              className={styles.slitDepthEdge}
              data-slit-part="depth-edge"
              d="M 509 32 V 38 H 611 V 32"
            />
            <path className={styles.slitCalibration} d="M 482 16 H 509 M 611 16 H 639" />
            <text x="513" y="52">
              SIGNAL SLIT
            </text>
          </g>
        </g>

        <g
          className={styles.readouts}
          data-instrument-part="near-ticks"
          data-material-weight="light"
          aria-hidden="true"
        >
          <path d="M 98 454 H 116 V 436" />
          <text x="89" y="478">
            0 / 0
          </text>
          <path d="M 717 239 H 744 V 258" />
          <text x="718" y="278">
            X+42
          </text>
          <path d="M 652 151 V 120 H 676" />
          <text x="682" y="124">
            Y-18
          </text>
          <path d="M 568 427 V 456 H 588" />
          <text x="594" y="460">
            R.04
          </text>
        </g>

        {hasCoordinates ? (
          <g
            className={styles.coordinateLabels}
            data-instrument-part="coordinate-labels"
            aria-hidden="true"
          >
            <text x="70" y="438">
              PRESENCE
            </text>
            <text x="592" y="444">
              PERCEPTION
            </text>
            <text x="506" y="225">
              EXPRESSION
            </text>
            <text x="675" y="146">
              AGENCY
            </text>
          </g>
        ) : null}

        {phase === 'scan' ? (
          <g data-instrument-part="signal-scan" aria-hidden="true">
            <path d="M 374 292 H 531" />
          </g>
        ) : null}

        {phase === 'complete' ? (
          <g
            className={styles.publicStatus}
            data-signal-lens-public-status="true"
            aria-live="polite"
          >
            <text x="394" y="555">
              PUBLIC OBSERVATIONS 路 0
            </text>
          </g>
        ) : null}
      </svg>
      <figcaption id="signal-lens-instrument-caption" className={styles.caption}>
        Signal Lens / calibrated optical assembly
      </figcaption>
      <ul
        id="signal-lens-coordinate-readings"
        className={styles.coordinateReadings}
        aria-label="Coordinate readings"
      >
        {signalLensResearchCoordinates.map((coordinate) => (
          <li key={coordinate.id} data-coordinate-reading>
            {coordinate.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}
