"use client";

/**
 * Ambient animated blob field behind the public portfolio. Pure CSS (no
 * WebGL/canvas) — an SVG "goo" filter (blur + contrast) makes overlapping
 * blurred circles merge into a single liquid surface as they drift, which
 * is the classic gooey/liquid effect without any runtime cost beyond a few
 * blurred divs. Kept to the site's existing accent blue rather than a
 * rainbow gradient, per Lucas's "keep the calm foundation" direction.
 * Respects prefers-reduced-motion by freezing the blobs in place.
 */
export default function LiquidBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="absolute h-0 w-0">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -11"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div className="absolute inset-0 [filter:url(#liquid-goo)]">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
        <span className="blob blob-4" />
      </div>

      {/* Soft wash over the blobs so they read as background, not foreground shapes */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] dark:bg-black/70" />

      <style>{`
        .blob {
          position: absolute;
          border-radius: 9999px;
          background: radial-gradient(circle at 35% 35%, #2997ff, #0071e3 60%, transparent 75%);
          opacity: 0.5;
          will-change: transform;
        }
        :global(.dark) .blob { opacity: 0.35; }
        .blob-1 { top: 8%; left: 8%; width: 42vmax; height: 42vmax; animation: float-a 26s ease-in-out infinite; }
        .blob-2 { top: 45%; right: 5%; width: 34vmax; height: 34vmax; animation: float-b 32s ease-in-out infinite; }
        .blob-3 { bottom: 5%; left: 20%; width: 30vmax; height: 30vmax; animation: float-c 22s ease-in-out infinite; }
        .blob-4 { top: 25%; left: 45%; width: 22vmax; height: 22vmax; animation: float-d 19s ease-in-out infinite; }

        @keyframes float-a {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(8vmax, 6vmax) scale(1.08); }
          66% { transform: translate(-4vmax, 10vmax) scale(0.94); }
        }
        @keyframes float-b {
          0%, 100% { transform: translate(0, 0) scale(1); }
          40% { transform: translate(-10vmax, -4vmax) scale(0.9); }
          75% { transform: translate(-2vmax, 8vmax) scale(1.1); }
        }
        @keyframes float-c {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(9vmax, -8vmax) scale(1.12); }
        }
        @keyframes float-d {
          0%, 100% { transform: translate(0, 0) scale(1); }
          30% { transform: translate(-6vmax, 5vmax) scale(0.92); }
          70% { transform: translate(7vmax, 3vmax) scale(1.05); }
        }

        @media (prefers-reduced-motion: reduce) {
          .blob { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
