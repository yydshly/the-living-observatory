import { evidenceBoundaries } from './content';

export function EvidenceBoundary() {
  return (
    <section aria-labelledby="evidence-boundary-heading">
      <h2 id="evidence-boundary-heading" className="font-display">
        Evidence boundary
      </h2>
      {evidenceBoundaries.map((boundary) => (
        <section key={boundary.category} aria-labelledby={`boundary-${boundary.category}`}>
          <h3 id={`boundary-${boundary.category}`}>{boundary.category}</h3>
          <p>{boundary.summary}</p>
        </section>
      ))}
    </section>
  );
}
