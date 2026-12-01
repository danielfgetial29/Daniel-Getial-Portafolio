export default function Orbits({ className = "" }) {
  return (
    <svg viewBox="0 0 600 400" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <ellipse
          cx="300"
          cy="200"
          rx="260"
          ry="90"
          transform="rotate(-18 300 200)"
          className="orbit-a"
        />
        <ellipse
          cx="300"
          cy="200"
          rx="220"
          ry="120"
          transform="rotate(24 300 200)"
          className="orbit-b"
        />
        <ellipse
          cx="300"
          cy="200"
          rx="180"
          ry="60"
          transform="rotate(-40 300 200)"
          className="orbit-c"
        />
      </g>
    </svg>
  );
}
