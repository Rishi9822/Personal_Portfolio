import { motion } from "framer-motion";
import { memo, useEffect, useRef, useState } from "react";

import { useDepth } from "@/hooks/useDepth";
import { useFitScale } from "@/hooks/useFitScale";

const KEY_LAYERS = 6;
const BASE_LAYERS = 12;

// 5 x 3 board. `cat` drives colour + the legend highlight.
const KEYS = [
  { name: "esc", tag: "SYS", cat: "sys" },
  { name: "JavaScript", tag: "LANG", cat: "lang" },
  { name: "Java", tag: "LANG", cat: "lang" },
  { name: "HTML", tag: "LANG", cat: "lang" },
  { name: "CSS", tag: "LANG", cat: "lang" },

  { name: "React", tag: "FRONT", cat: "front" },
  { name: "Tailwind", tag: "FRONT", cat: "front" },
  { name: "Node.js", tag: "BACK", cat: "back" },
  { name: "Express", tag: "BACK", cat: "back" },
  { name: "MongoDB", tag: "BACK", cat: "back" },

  { name: "REST API", tag: "BACK", cat: "back" },
  { name: "Git", tag: "TOOLS", cat: "tools" },
  { name: "GitHub", tag: "TOOLS", cat: "tools" },
  { name: "SEO", tag: "TOOLS", cat: "tools" },
  { name: "Ship it", tag: "DEPLOY", cat: "ship" },
];

// The order the keys get hit, so the typing reads as typing and not as a sweep.
const PRESS_ORDER = [3, 11, 0, 7, 13, 5, 9, 1, 14, 6, 12, 2, 10, 4, 8];
const PRESS_STEP = 0.27;

// Loose caps hovering around the board: x/y on the board plane, z = height.
const FLOATS = [
  { glyph: "{ }", cat: "back", x: -88, y: 24, z: 96, pk: 30, dur: 7.2, delay: 0, rot: 7, size: 66 },
  { glyph: "</>", cat: "front", x: 452, y: -86, z: 150, pk: 44, dur: 9.4, delay: -2.4, rot: -9, size: 70 },
  { glyph: "npm", cat: "lang", x: -122, y: 296, z: 70, pk: 20, dur: 6.1, delay: -1.2, rot: 6, size: 62 },
  { glyph: "⌘", cat: "tools", x: 506, y: 246, z: 118, pk: 36, dur: 8.3, delay: -3.6, rot: -7, size: 64 },
];

const Layers = ({ count }) =>
  Array.from({ length: count }, (_, k) => <i key={k} className="kb-l" style={{ "--k": k }} />);

const Cap = memo(function Cap({ tag, name, glyph }) {
  return (
    <>
      <Layers count={KEY_LAYERS} />
      <b className="kb-top">
        {glyph ? (
          <span className="kb-glyph">{glyph}</span>
        ) : (
          <>
            <span className="kb-tag">{tag}</span>
            <span className="kb-name">{name}</span>
          </>
        )}
      </b>
    </>
  );
});

function Keyboard3D({ active = null, className = "" }) {
  const sceneRef = useRef(null);
  const [live, setLive] = useState(() => typeof IntersectionObserver === "undefined");
  const depth = useDepth(sceneRef);
  const { wrapRef, stageRef, scale, height } = useFitScale();

  // Only type while the board is actually on screen.
  useEffect(() => {
    const node = sceneRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={(node) => {
        wrapRef.current = node;
        sceneRef.current = node;
      }}
      className={`kb-fit ${className}`}
      style={{ height }}
      role="img"
      aria-label="A 3D mechanical keyboard whose keys are labelled with my main skills: JavaScript, Java, HTML, CSS, React, Tailwind, Node.js, Express, MongoDB, REST API, Git, GitHub and SEO."
    >
      <div ref={stageRef} className="kb-stage" style={{ transform: `scale(${scale})` }}>
        <motion.div
          className={`kb-persp ${live ? "is-live" : ""}`}
          data-active={active ?? undefined}
          style={{ "--par": depth }}
        >
          <div className="kb-board">
            <div className="kb-ground" />

            <div className="kb-plate" />
            <div className="kb-base">
              {Array.from({ length: BASE_LAYERS }, (_, k) => (
                <i key={k} className="kb-bl" style={{ "--k": k }} />
              ))}
            </div>

            {KEYS.map((key, i) => (
              <div
                key={key.name}
                className="kb-key"
                data-cat={key.cat}
                data-dim={active && active !== key.cat ? "true" : undefined}
                style={{
                  "--c": i % 5,
                  "--r": Math.floor(i / 5),
                  "--delay": `${PRESS_ORDER.indexOf(i) * PRESS_STEP}s`,
                }}
              >
                <div className="kb-cap">
                  <Cap {...key} />
                </div>
              </div>
            ))}

            {FLOATS.map((f) => (
              <div
                key={f.glyph}
                className="kb-float"
                data-cat={f.cat}
                data-dim={active && active !== f.cat ? "true" : undefined}
                style={{
                  "--fx": `${f.x}px`,
                  "--fy": `${f.y}px`,
                  "--fz": `${f.z}px`,
                  "--pk": `${f.pk}px`,
                  "--dur": `${f.dur}s`,
                  "--dl": `${f.delay}s`,
                  "--rot": `${f.rot}deg`,
                  "--fs": `${f.size}px`,
                }}
              >
                <div className="kb-drift">
                  <Cap glyph={f.glyph} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default memo(Keyboard3D);
