import { ObservationRegistryEntry } from './ObservationRegistryEntry';
import { ObservationStatusSummary } from './ObservationStatusSummary';
import { buildObservationIndexEntries } from './view-model';

export function ObservationIndexPage() {
  const entries = buildObservationIndexEntries();

  return (
    <main data-route-shell="internal-observation-index" id="observation-index-content">
      <header>
        <h1>Internal Observation Registry</h1>
        <p>
          Internal status review for pending research records. This is not a public project index.
        </p>
      </header>
      <ObservationStatusSummary entries={entries} />
      <section aria-labelledby="observation-registry-heading">
        <h2 id="observation-registry-heading">Observation records</h2>
        <ol>
          {entries.map((entry) => (
            <li key={entry.missionId}>
              <ObservationRegistryEntry entry={entry} />
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
