// Pembatas gelombang SVG. `fill` = warna section di bawah gelombang.
export default function WaveDivider({ fill = '#ffffff', flip = false, className = '' }) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-12 w-full sm:h-16 lg:h-24"
      >
        <path
          fill={fill}
          fillOpacity="0.55"
          d="M0,64 C240,120 480,0 720,48 C960,96 1200,24 1440,64 L1440,120 L0,120 Z"
        />
        <path
          fill={fill}
          d="M0,88 C200,40 420,112 720,80 C1020,48 1240,104 1440,76 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  )
}
