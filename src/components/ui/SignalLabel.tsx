type SignalLabelProps = {
  label: string;
  identifier?: string;
  status?: string;
};

export function SignalLabel({ label, identifier, status }: SignalLabelProps) {
  return (
    <p className="telemetry-label" data-signal-label>
      <span>{label}</span>
      {identifier ? <span> · {identifier}</span> : null}
      {status ? <span> · {status}</span> : null}
    </p>
  );
}
