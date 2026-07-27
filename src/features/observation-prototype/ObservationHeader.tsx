type ObservationHeaderProps = {
  title: string;
};

export function ObservationHeader({ title }: ObservationHeaderProps) {
  return (
    <header>
      <p className="telemetry-label">OH-01</p>
      <p className="telemetry-label">Pending — internal prototype</p>
      <h1 className="font-display">{title}</h1>
      <p className="telemetry-label">Research question — hypothesis</p>
      <p>Can AI become a relationship that persists?</p>
      <p>This is not a claim of current capability.</p>
    </header>
  );
}
