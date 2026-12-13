export function StatusPill({ status }) {
  return (
    <span className={`status-pill status-pill--${status || 'draft'}`}>
      {status || 'draft'}
    </span>
  );
}
