import { motion } from "framer-motion";
import { memo, useMemo, useRef } from "react";

import photoSrc from "@/assets/opt/photo.webp";
import { useDepth } from "@/hooks/useDepth";
import { useFitScale } from "@/hooks/useFitScale";
import { SEO_PROFILE } from "@/lib/seo";

const EDGE_LAYERS = 5;

const buildBars = () => {
  // Deterministic pseudo-random bars so the barcode is stable between renders.
  const bars = [];
  let x = 0;
  let seed = 7;
  while (x < 132) {
    seed = (seed * 9301 + 49297) % 233280;
    const w = 1 + Math.round((seed / 233280) * 3);
    const gap = 1 + (seed % 3);
    if (x + w > 132) break;
    bars.push({ x, w });
    x += w + gap;
  }
  return bars;
};

function IdBadge() {
  const sceneRef = useRef(null);
  const depth = useDepth(sceneRef);
  const { wrapRef, stageRef, scale, height } = useFitScale();
  const bars = useMemo(() => buildBars(), []);
  const college = SEO_PROFILE.collegeName || "K.D.K. College of Engineering, Nagpur";

  return (
    <div
      ref={(node) => {
        wrapRef.current = node;
        sceneRef.current = node;
      }}
      className="id-fit"
      style={{ height }}
    >
      <div ref={stageRef} className="id-stage" style={{ transform: `scale(${scale})` }}>
        <motion.div className="id-inner" style={{ "--par": depth }}>
          {/* background: solid disc + dashed ring, slowest parallax */}
          <div className="id-par" style={{ "--pm": "-18px" }} aria-hidden="true">
            <div className="id-disc" />
          </div>
          <div className="id-par" style={{ "--pm": "-34px" }} aria-hidden="true">
            <div className="id-ring">
              <svg viewBox="0 0 400 400">
                <circle
                  cx="200"
                  cy="200"
                  r="198"
                  fill="none"
                  stroke="hsl(var(--foreground) / 0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="3 11"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* midground: lanyard + badge swaying as one body */}
          <div className="id-par" style={{ "--pm": "-8px" }}>
            <div className="id-sway">
              <div className="id-strap" aria-hidden="true">
                RISHI PATEL · RISHI PATEL · RISHI PATEL ·
              </div>
              <div className="id-clasp" aria-hidden="true" />
              <div className="id-card">
                {Array.from({ length: EDGE_LAYERS }, (_, k) => (
                  <i key={k} className="id-edge" style={{ "--k": k + 1 }} />
                ))}
                <div className="id-face">
                  <div className="id-slot" aria-hidden="true" />
                  <img
                    className="id-photo"
                    src={photoSrc}
                    alt="Portrait of Rishi Patel"
                    width="260"
                    height="246"
                    decoding="async"
                  />
                  <p className="id-name">Rishi Patel</p>
                  <p className="id-role">{SEO_PROFILE.rolePrimary || "Full-Stack Developer"}</p>
                  <p className="id-meta">
                    {college}
                    <br />
                    Computer Science · Final year
                  </p>
                  <svg className="id-bars" viewBox="0 0 132 24" aria-hidden="true">
                    {bars.map((bar) => (
                      <rect key={bar.x} x={bar.x} y="0" width={bar.w} height="24" fill="hsl(40 14% 8%)" />
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* foreground: pills travel the furthest */}
          <div className="id-par" style={{ "--pm": "-64px" }}>
            <span className="id-pill id-pill-work">
              <i aria-hidden="true" />
              Open to work
            </span>
          </div>
          <div className="id-par" style={{ "--pm": "-92px" }}>
            <span className="id-pill id-pill-geo">Nagpur · 21.1458°N 79.0882°E</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default memo(IdBadge);
