"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient animated blob field behind the public portfolio. Pure CSS/SVG
 * (no WebGL/canvas) — an SVG "goo" filter (blur + contrast) makes
 * overlapping blurred circles merge into a single liquid surface as they
 * drift. Kept to the site's existing accent-blue family rather than a
 * rainbow gradient, per Lucas's "keep the calm foundation" direction.
 *
 * Cursor interaction (kept deliberately simple per Lucas's request — an
 * earlier version had one blob physically drag toward the cursor, which he
 * didn't like): horizontal cursor position slowly hue-rotates the whole
 * blob field within a narrow range, so the color drifts gently as you move
 * rather than blobs chasing the pointer. The slowness comes from a long CSS
 * `transition` on `filter` — JS just sets a CSS variable on pointermove,
 * the easing is free.
 *
 * Layout note: the outer box is deliberately larger than the viewport
 * (bled out by 20vmax on every side) and the filtered blob-field is
 * re-centered to exactly the viewport within it. The goo filter's blur
 * needs room to fade to transparent before anything clips it — when the
 * filtered element's own edge *was* the clip boundary (an earlier version
 * had both at inset-0), the blur got truncated mid-fade and the contrast
 * matrix turned that truncation into a hard, visible colored line (this
 * showed up as a bar at the bottom of the screen, where one blob sits close
 * to the edge). The outer box stays `fixed`, so being larger than the
 * viewport doesn't add page scroll — anything past the actual viewport
 * simply isn't rendered on screen regardless.
 */
const BLEED = "20vmax";

export default function LiquidBackground() {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      const pct = e.clientX / window.innerWidth; // 0 (left) .. 1 (right)
      const hue = (pct - 0.5) * 40; // -20deg .. +20deg — stays in the blue family
      fieldRef.current?.style.setProperty("--hue-shift", `${hue}deg`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed -z-10 overflow-hidden"
      style={{ inset: `-${BLEED}` }}
    >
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

      <div ref={fieldRef} className="blob-field absolute" style={{ inset: BLEED }}>
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
        <span className="blob blob-4" />
      </div>

      {/* Soft wash over the blobs so they read as background, not foreground shapes */}
      <div className="absolute bg-white/70 backdrop-blur-[2px] dark:bg-black/70" style={{ inset: BLEED }} />

      <style>{`
        .blob-field {
          filter: url(#liquid-goo) hue-rotate(var(--hue-shift, 0deg));
          transition: filter 2.5s ease-out;
        }
        .blob {
          position: absolute;
          border-radius: 9999px;
          background: radial-gradient(circle at 35% 35%, #2997ff, #0071e3 60%, transparent 75%);
          opacity: 0.5;
          will-change: transform;
        }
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

        @media (prefers-color-scheme: dark) {
          .blob { opacity: 0.35; }
        }

        @media (prefers-reduced-motion: reduce) {
          .blob { animation: none !important; }
          .blob-field { transition: none; }
        }
      `}</style>
    </div>
  );
}
