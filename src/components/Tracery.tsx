export function Tracery() {
  return (
    <svg
      className="tracery"
      viewBox="-250 -250 500 500"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <defs>
        <g id="lancet">
          <path d="M0 -205 Q-67 -160 0 -65 Q67 -160 0 -205Z" />
          <path d="M0 -192 Q-48 -157 0 -83 Q48 -157 0 -192Z" />
          <circle cy="-158" r="15" />
          <path d="M0 -58 Q-18 -42 0 -21 Q18 -42 0 -58Z" />
        </g>
      </defs>
      {[21, 61, 65, 205, 210, 232].map((r) => (
        <circle key={r} r={r} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <use key={i} href="#lancet" transform={`rotate(${i * 30})`} />
      ))}
    </svg>
  );
}
