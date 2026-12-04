/**
 * The Conclave "Relay" spinner: three arcs chase each other around a ring.
 * <SvgDefs /> must be rendered once per page; every <ConclaveMark /> reuses its gradient and filter.
 */
export function SvgDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="cv-mark-g" gradientUnits="userSpaceOnUse" x1="172" y1="8" x2="28" y2="184">
          <stop offset="0" stopColor="#8b80f6" />
          <stop offset=".5" stopColor="#5a50e2" />
          <stop offset="1" stopColor="#3a32b1" />
        </linearGradient>
        <filter id="cv-goo" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

type Props = { size?: number; big?: boolean; label?: string };

export function ConclaveMark({ size, big = false, label }: Props) {
  return (
    <svg
      className={big ? "mk big" : "mk"}
      width={big ? undefined : size}
      height={big ? undefined : size}
      viewBox="0 0 192 192"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <g filter="url(#cv-goo)">
        <circle className="re a1" cx="96" cy="96" r="72" pathLength="360" strokeDasharray="57.2 302.8" strokeDashoffset="-259.4" />
        <circle className="re a2" cx="96" cy="96" r="72" pathLength="360" strokeDasharray="71.2 288.8" strokeDashoffset="-144.4" />
        <circle className="re a3" cx="96" cy="96" r="72" pathLength="360" strokeDasharray="57.2 302.8" strokeDashoffset="-43.4" />
      </g>
    </svg>
  );
}
