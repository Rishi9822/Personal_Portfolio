"use client";

import { useEffect, useRef } from "react";

const MouseFollowingEyes = ({
  className = "",
  size = 40,
  offset = { bottom: 24, right: 24 },
  maxMove = 10,
}) => {
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const pupils = [
      { eye: leftEyeRef, pupil: leftPupilRef },
      { eye: rightEyeRef, pupil: rightPupilRef },
    ];
    const centers = pupils.map(() => ({ x: 0, y: 0 }));
    const safeMaxMove = Math.max(1, Math.min(maxMove, size * 0.3));
    let frame = 0;

    // The eyes are `position: fixed`, so their centres only change on resize.
    // Measure once here instead of reading layout inside every animation frame
    // (that forced a synchronous layout during scrolling).
    const measure = () => {
      pupils.forEach(({ eye }, i) => {
        const el = eye.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        centers[i] = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      });
    };

    const apply = () => {
      frame = 0;
      const { x: mouseX, y: mouseY } = mouseRef.current;
      pupils.forEach(({ pupil }, i) => {
        const pupilEl = pupil.current;
        if (!pupilEl) return;
        const dx = mouseX - centers[i].x;
        const dy = mouseY - centers[i].y;
        const distance = Math.hypot(dx, dy) || 1;
        const clamped = Math.min(safeMaxMove, distance);
        pupilEl.style.transform = `translate(-50%, -50%) translate(${(dx / distance) * clamped}px, ${(dy / distance) * clamped}px)`;
      });
    };

    // Work happens only when the pointer actually moves, at most once a frame.
    const handlePointerMove = (event) => {
      mouseRef.current.x = event.clientX;
      mouseRef.current.y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    mouseRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    measure();
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", measure);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [maxMove, size]);

  const pupilSize = Math.max(8, Math.round(size * 0.4));
  const eyeHighlightSize = Math.max(3, Math.round(size * 0.15));

  return (
    <div
      aria-hidden="true"
      style={{ bottom: `${offset.bottom}px`, right: `${offset.right}px` }}
      className={`pointer-events-none fixed z-40 hidden sm:flex items-center gap-2 p-2 ${className}`.trim()}
    >
      <div
        ref={leftEyeRef}
        style={{ width: `${size}px`, height: `${size}px` }}
        className="mfe-eye relative overflow-hidden rounded-full border border-border bg-foreground/95"
      >
        <div
          ref={leftPupilRef}
          style={{
            width: `${pupilSize}px`,
            height: `${pupilSize}px`,
            transform: "translate(-50%, -50%) translate(0px, 0px)",
          }}
          className="absolute left-1/2 top-1/2 rounded-full bg-background transition-transform duration-75 ease-out"
        >
          <div
            style={{ width: `${eyeHighlightSize}px`, height: `${eyeHighlightSize}px` }}
            className="absolute bottom-0.5 right-0.5 rounded-full bg-foreground/70"
          />
        </div>
        <div className="mfe-lid absolute inset-0" />
      </div>

      <div
        ref={rightEyeRef}
        style={{ width: `${size}px`, height: `${size}px` }}
        className="mfe-eye relative overflow-hidden rounded-full border border-border bg-foreground/95"
      >
        <div
          ref={rightPupilRef}
          style={{
            width: `${pupilSize}px`,
            height: `${pupilSize}px`,
            transform: "translate(-50%, -50%) translate(0px, 0px)",
          }}
          className="absolute left-1/2 top-1/2 rounded-full bg-background transition-transform duration-75 ease-out"
        >
          <div
            style={{ width: `${eyeHighlightSize}px`, height: `${eyeHighlightSize}px` }}
            className="absolute bottom-0.5 right-0.5 rounded-full bg-foreground/70"
          />
        </div>
        <div className="mfe-lid absolute inset-0" />
      </div>

      <style>{`
        .mfe-eye { animation: mfe-blink 16s infinite; }
        .mfe-lid {
          background: hsl(var(--card));
          transform: scaleY(0);
          transform-origin: top;
          animation: mfe-lid-blink 16s infinite;
        }
        .mfe-eye:nth-child(2),
        .mfe-eye:nth-child(2) .mfe-lid {
          animation-delay: 0.08s;
        }
        @media (prefers-reduced-motion: reduce) {
          .mfe-eye,
          .mfe-lid {
            animation: none;
          }
        }
        @keyframes mfe-blink {
          0%, 92%, 100% { transform: scaleY(1); }
          94%, 96% { transform: scaleY(0.08); }
        }
        @keyframes mfe-lid-blink {
          0%, 92%, 100% { transform: scaleY(0); }
          94%, 96% { transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
};

export { MouseFollowingEyes };
