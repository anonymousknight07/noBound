/** The broken "o". With `parts`, one arc lights up for each hint that is open. */
export function Ring({ parts = 0, lit = 0 }: { parts?: number; lit?: number }) {
  const length = 2 * Math.PI * 38;
  const count = parts || 1;
  const gap = parts ? 26 : 9;
  const arc = length / count - gap;
  return (
    <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx="50"
          cy="50"
          r="38"
          fill="none"
          strokeWidth="24"
          className={parts && i >= lit ? 'off' : undefined}
          strokeDasharray={`${arc} ${length - arc}`}
          transform={`rotate(${(parts ? -90 : 14) + (360 / count) * i + (gap / 2 / length) * 360} 50 50)`}
        />
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo" role="img" aria-label="noBound">
      <span aria-hidden="true">n</span>
      <Ring />
      <span aria-hidden="true">Bound</span>
    </span>
  );
}
