export function RestrictedScreen({ message = 'This archive is private.' }) {
  return (
    <div className="restricted">
      <div className="restricted__card glass">
        <h1>Access restricted</h1>
        <p>{message}</p>
      </div>
    </div>
  );
}
