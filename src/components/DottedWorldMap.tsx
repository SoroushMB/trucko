export function DottedWorldMap({ className = "" }: { className?: string }) {
  // Parametric dot-matrix silhouette approximating Eurasia / Middle East / Africa / Americas
  const dots: Array<[number, number, boolean?]> = [];
  const rows = 18;
  const cols = 34;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = c / cols;
      const ny = r / rows;

      const inAmericas =
        (nx > 0.08 && nx < 0.25 && ny > 0.16 && ny < 0.48 && nx + ny * 0.4 < 0.38) ||
        (nx > 0.18 && nx < 0.30 && ny >= 0.48 && ny < 0.84 && nx - (ny - 0.5) * 0.15 > 0.15);
      const inEurope = nx > 0.41 && nx < 0.58 && ny > 0.14 && ny < 0.36;
      const inMiddleEastAfrica =
        (nx > 0.43 && nx < 0.62 && ny >= 0.36 && ny < 0.78 && Math.abs(nx - 0.51) < 0.11 - (ny - 0.4) * 0.12);
      const inAsia =
        nx >= 0.55 && nx < 0.88 && ny > 0.15 && ny < 0.62 && !(nx > 0.80 && ny > 0.48);
      const inAustralia = nx > 0.76 && nx < 0.88 && ny > 0.65 && ny < 0.82;

      if (inAmericas || inEurope || inMiddleEastAfrica || inAsia || inAustralia) {
        const isHub =
          (c === 19 && r === 7) || // Tehran / Middle East corridor
          (c === 17 && r === 5) || // Istanbul
          (c === 18 && r === 8);   // Bandar Abbas
        dots.push([c * 10 + 6, r * 10 + 6, isHub]);
      }
    }
  }

  return (
    <svg
      viewBox="0 0 350 190"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {dots.map(([cx, cy, hub], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={hub ? 2.4 : 1.65}
          fill={hub ? "#ff571a" : "currentColor"}
          opacity={hub ? 0.65 : 0.22}
        />
      ))}
    </svg>
  );
}
