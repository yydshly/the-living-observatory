import { countObservationStatuses, type ObservationIndexEntry } from './view-model';

export function ObservationStatusSummary({
  entries,
}: Readonly<{ entries: readonly ObservationIndexEntry[] }>) {
  const statusCounts = countObservationStatuses(entries);

  return (
    <section aria-labelledby="observation-status-heading">
      <h2 id="observation-status-heading">Registry status</h2>
      <p>These are current Registry counts, not future claims.</p>
      <ul aria-label="Registry status legend">
        {statusCounts.map(({ accessState, label, count }) => (
          <li key={accessState}>
            {label} {count}
          </li>
        ))}
      </ul>
    </section>
  );
}
