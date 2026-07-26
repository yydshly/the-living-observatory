import styles from './SignalLensInstrument.module.css';
import { signalLensResearchCoordinates } from './SignalLensCoordinateGeometry';
import { SignalLensOpticalAssembly } from './SignalLensOpticalAssembly';
import { hasSignalLensReachedPhase, type SignalLensEntrancePhase } from './signalLensEntrance';

export function SignalLensInstrument({
  composition,
  phase = 'complete',
}: {
  composition?: 'hero';
  phase?: SignalLensEntrancePhase;
} = {}) {
  const hasFilament = hasSignalLensReachedPhase(phase, 'filament');
  const hasCoordinates = hasSignalLensReachedPhase(phase, 'coordinates');
  const hasPublicTelemetry = hasSignalLensReachedPhase(phase, 'coordinates');

  return (
    <figure
      className={styles.instrument}
      data-instrument-state={
        phase === 'complete' ? 'calibrated' : phase === 'calibration' ? 'settling' : 'capturing'
      }
      data-signal-lens-instrument
      aria-describedby="signal-lens-coordinate-readings"
      aria-labelledby="signal-lens-instrument-caption"
    >
      <SignalLensOpticalAssembly
        calibrated={phase === 'complete'}
        composition={composition}
        showDiagnostics={phase !== 'complete'}
        showFilament={hasFilament}
        showOutputPaths={hasCoordinates || hasSignalLensReachedPhase(phase, 'refract')}
        showScan={phase === 'scan'}
      />
      <figcaption id="signal-lens-instrument-caption" className={styles.caption}>
        Signal Lens / calibrated optical assembly
      </figcaption>
      {hasCoordinates ? (
        <ul
          id="signal-lens-coordinate-readings"
          className={styles.coordinateReadings}
          data-instrument-part="coordinate-labels"
          aria-label="Coordinate readings"
        >
          {signalLensResearchCoordinates.map((coordinate) => (
            <li key={coordinate.id} data-coordinate-reading>
              {coordinate.label}
            </li>
          ))}
        </ul>
      ) : null}
      {hasPublicTelemetry ? (
        <p
          className={styles.publicStatus}
          data-instrument-part="public-telemetry"
          data-signal-lens-public-status="true"
          aria-live="polite"
        >
          PUBLIC OBSERVATIONS 路 0
        </p>
      ) : null}
    </figure>
  );
}
