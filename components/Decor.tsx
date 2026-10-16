/** Faint line-art palm/leaf sprig used as background decoration. */
export function LeafSprig({ className = "" }: { className?: string }) {
  const leaves = [
    { y: 40, r: -38, s: 1 },
    { y: 70, r: 34, s: 0.95 },
    { y: 100, r: -42, s: 0.9 },
    { y: 130, r: 38, s: 0.85 },
    { y: 160, r: -46, s: 0.75 },
    { y: 186, r: 42, s: 0.65 },
  ];
  return (
    <svg aria-hidden viewBox="0 0 200 240" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" className={className}>
      <path d="M100 236 C 100 170, 102 100, 108 14" />
      {leaves.map(({ y, r, s }) => (
        <g key={y} transform={`translate(${100 + (220 - y) * 0.03} ${y}) rotate(${r}) scale(${s})`}>
          <path d="M0 0 C 18 -16, 52 -18, 78 0 C 52 18, 18 16, 0 0 Z" transform={r < 0 ? "scale(-1 1)" : undefined} />
          <path d="M0 0 L 74 0" transform={r < 0 ? "scale(-1 1)" : undefined} />
          {[16, 30, 44, 58].map((x) => (
            <path key={x} d={`M${x} 0 L ${x + 9} -${9 - x / 10} M${x} 0 L ${x + 9} ${9 - x / 10}`} transform={r < 0 ? "scale(-1 1)" : undefined} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Solid map pin with a cut-out centre. */
export function PinSolid({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 1.5a8 8 0 0 0-8 8c0 5.6 6.6 12.2 7.3 12.8a1 1 0 0 0 1.4 0C13.4 21.7 20 15.1 20 9.5a8 8 0 0 0-8-8Zm0 11.25a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5Z"
      />
    </svg>
  );
}
