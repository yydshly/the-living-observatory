type PendingResearchStatusProps = {
  missingMaterials: string[];
};

export function PendingResearchStatus({ missingMaterials }: PendingResearchStatusProps) {
  return (
    <aside aria-label="Pending research status">
      <h2 className="font-display">Pending research status</h2>
      <p>This direct route is for internal experience review, not publication.</p>
      <p>
        Its content is source-bounded, asset references are intentionally absent, and owner
        confirmation is still required.
      </p>
      <h3>Missing materials</h3>
      <ul>
        {missingMaterials.map((material) => (
          <li key={material}>{material}</li>
        ))}
      </ul>
    </aside>
  );
}
