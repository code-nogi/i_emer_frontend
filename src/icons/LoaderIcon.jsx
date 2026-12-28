/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const LoaderIcon = () => {
  return (
    <svg role="status" aria-label="Loading" viewBox="0 0 100 100">
      <style>{`@keyframes ls-sweep{0%{transform:translateY(120%)}100%{transform:translateY(-120%)}}`}</style>

      <defs>
        <clipPath id="loader-clip-triangle">
          <path d="M91.17,81.374l0.006-0.004l-0.139-0.24c-0.068-0.128-0.134-0.257-0.216-0.375l-37.69-65.283c-0.611-1.109-1.776-1.87-3.133-1.87c-1.47,0-2.731,0.887-3.285,2.153l-0.004-0.002L9.312,80.529l0.036,0.021c-0.505,0.618-0.82,1.397-0.82,2.257c0,1.982,1.607,3.59,3.588,3.59h0h75.767v0c1.982,0,3.589-1.607,3.589-3.589C91.472,82.297,91.362,81.814,91.17,81.374z" />
        </clipPath>
        <linearGradient id="loader-sw-triangle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-light-red)" stopOpacity="0" />
          <stop offset="0.5" stopColor="var(--color-faded-red)" />
          <stop offset="1" stopColor="var(--color-light-red)" stopOpacity="0" />
        </linearGradient>
        <filter
          id="loader-filter-triangle"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.35"
            numOctaves="3"
            seed="9"
            result="n"
          />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.85 0"
            result="coloredNoise"
          />
          <feBlend in="SourceGraphic" in2="coloredNoise" mode="overlay" />
        </filter>
      </defs>
      <g clipPath="url(#loader-clip-triangle)">
        <rect width="100" height="100" fill="var(--color-deep-red)" />
        <rect
          width="100"
          height="100"
          fill="url(#loader-sw-triangle)"
          style={{
            animation: `ls-sweep 1.4s cubic-bezier(.5,0,.5,1) infinite`,
          }}
        />
        <rect
          width="100"
          height="100"
          filter="url(#loader-filter-triangle)"
          opacity="0.8"
          style={{ mixBlendMode: "hard-light" }}
          fill="url(#loader-sw-triangle)"
        />
      </g>
      <circle cx="50" cy="37.4" r="5.2" fill="var(--color-light)" />
      <rect
        x="44.84"
        y="47.24"
        width="10.32"
        height="32.32"
        rx="2.1"
        fill="var(--color-light)"
      />
    </svg>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default LoaderIcon;
