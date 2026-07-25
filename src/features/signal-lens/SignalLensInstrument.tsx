import styles from './SignalLensInstrument.module.css';
import { hasSignalLensReachedPhase, type SignalLensEntrancePhase } from './signalLensEntrance';

const opticalPlates = [
  { id: 'a', label: 'Optical plate A', points: '306,216 414,188 466,338 354,366' },
  { id: 'b', label: 'Optical plate B', points: '367,181 483,158 531,315 411,340' },
  { id: 'c', label: 'Optical plate C', points: '436,212 550,190 597,334 480,358' },
  { id: 'd', label: 'Optical plate D', points: '500,247 607,228 645,361 535,382' },
] as const;

const coordinatePaths = [
  { id: 'presence', label: 'Presence', d: 'M 116 454 L 336 294' },
  { id: 'perception', label: 'Perception', d: 'M 173 506 L 568 427' },
  { id: 'expression', label: 'Expression', d: 'M 262 118 L 500 293 L 721 239' },
  { id: 'agency', label: 'Agency', d: 'M 394 470 L 652 151' },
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
        <g className={styles.referenceGrid} aria-hidden="true">
          <path d="M 75 118 H 784 M 75 241 H 784 M 75 364 H 784 M 75 487 H 784" />
          <path d="M 142 76 V 544 M 320 76 V 544 M 498 76 V 544 M 676 76 V 544" />
        </g>

        <g
          className={styles.yoke}
          data-instrument-part="asymmetric-yoke"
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

        <g className={styles.coordinatePaths} fill="none">
          {coordinatePaths.map((coordinate) => (
            <path
              key={coordinate.id}
              data-coordinate-path
              aria-label={coordinate.label}
              d={coordinate.d}
            />
          ))}
        </g>

        {hasFilament ? (
          <g data-instrument-part="signal-filament" aria-hidden="true">
            <path d="M 836 80 L 538 292" />
            <path d="M 503 292 L 568 427" />
          </g>
        ) : null}

        <g className={styles.plates}>
          {opticalPlates.map((plate, index) => (
            <g key={plate.id} data-optical-plate aria-label={plate.label}>
              <polygon points={plate.points} />
              <text x={337 + index * 64} y={176 + index * 18}>
                PLATE {plate.id.toUpperCase()}
              </text>
            </g>
          ))}
        </g>

        <g
          className={styles.signalSlit}
          data-instrument-part="rectangular-slit"
          aria-label="Rectangular signal slit"
        >
          <rect x="401" y="276" width="102" height="32" />
          <path d="M 374 292 H 401 M 503 292 H 531" />
          <text x="405" y="328">
            SIGNAL SLIT
          </text>
        </g>

        <g className={styles.readouts} data-instrument-part="near-ticks" aria-hidden="true">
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
        {coordinatePaths.map((coordinate) => (
          <li key={coordinate.id} data-coordinate-reading>
            {coordinate.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}
