import type { ObservationIndexEntry } from './view-model';

export function ObservationRegistryEntry({ entry }: Readonly<{ entry: ObservationIndexEntry }>) {
  return (
    <article aria-labelledby={`observation-${entry.missionId}`}>
      <h2 id={`observation-${entry.missionId}`}>
        {entry.missionId} — {entry.projectName}
      </h2>
      <p>
        <strong>Core question:</strong> {entry.coreQuestion}
      </p>
      <p>Design research framing — not verified capability</p>
      <p>
        <strong>Status:</strong> {entry.accessState === 'pending' ? 'Pending' : entry.accessState}
      </p>
      {entry.accessState === 'pending' ? (
        <p>Pending — source material and publication approval required</p>
      ) : null}
      <p>
        <strong>Research direction:</strong> {entry.researchDirection}
      </p>
      <p>Design Specification research framing only</p>
      {entry.detailAccess.kind === 'internal-prototype' ? (
        <p>
          <a href={entry.detailAccess.href}>Open internal prototype</a>{' '}
          <span>This remains pending and is not a public project page.</span>
        </p>
      ) : entry.accessState === 'pending' ? (
        <p>Detail unavailable while pending</p>
      ) : entry.accessState === 'draft' ? (
        <p>Detail unavailable while draft</p>
      ) : (
        <p>Detail route reserved for a future ready observation.</p>
      )}
    </article>
  );
}
