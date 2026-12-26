import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { memo, useRef } from "react";

const REPEATS = 5;

/**
 * A huge outlined section title that slides sideways as the page scrolls
 * (horizontal parallax). Alternate sections pass `reverse` so neighbouring
 * bands travel in opposite directions. Decorative: hidden from assistive tech,
 * one transform, driven by scroll progress, and static under reduced motion.
 */
function SectionBand({ word, reverse = false }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ["-42%", "0%"] : ["0%", "-42%"]);

  return (
    <div ref={ref} className="ed-band" aria-hidden="true">
      <motion.div className="ed-band-track" style={reduce ? undefined : { x }}>
        {Array.from({ length: REPEATS }, (_, i) => (
          <span key={i}>
            {word}
            <i />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default memo(SectionBand);
