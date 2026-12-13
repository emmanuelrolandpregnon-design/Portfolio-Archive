/* Minimal inline SVG set */

export function Monogram({ className = '' }) {
  return (
    <svg className={className} width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle"
        fontFamily="Instrument Serif, serif" fontSize="22" fill="currentColor">ER</text>
    </svg>
  );
}

export function IconHome(props) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9.8V20a.5.5 0 0 0 .5.5h4V15h4v5.5h4a.5.5 0 0 0 .5-.5V9.8" />
    </svg>
  );
}
