type Props = { completed: number; total: number };

export function ProgressTracker({ completed, total }: Props) {
  const pct = Math.round((completed / Math.max(1, total)) * 100);
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <strong>{completed}/{total} complete</strong>
        <span className="muted">{pct}%</span>
      </div>
      <div className="progress" style={{ marginTop: 8 }}>
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
