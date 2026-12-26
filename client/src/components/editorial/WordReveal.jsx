import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Fragment, useRef } from "react";

/* Each word rides at its own depth, so the heading fans out as it enters and
   settles into one line when centred on screen. Deterministic, 10-30px. */
const reachFor = (i) => 10 + ((i * 37) % 5) * 5;

function DriftWord({ children, progress, reach, reveal }) {
  const y = useTransform(progress, [0, 1], [reach, -reach]);
  return (
    <motion.span className="ed-word" aria-hidden="true" style={reach ? { y } : undefined}>
      {reveal(children)}
    </motion.span>
  );
}

/**
 * Word-by-word heading reveal. Every word slides up out of its own clipped
 * line box once, then (with `drift`) keeps moving at a per-word depth while
 * the heading crosses the viewport. Text is rendered immediately under
 * reduced motion, and the heading keeps a plain-text aria-label.
 */
export default function WordReveal({ text, as: Tag = "h2", className = "", delay = 0, id, drift = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drifting = drift && !reduce;

  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <DriftWord progress={scrollYProgress} reach={drifting ? reachFor(i) : 0} reveal={(w) => (
            <motion.span
              className="ed-word-inner"
              initial={reduce ? false : { y: "108%" }}
              animate={reduce || inView ? { y: "0%" } : { y: "108%" }}
              transition={{ duration: 0.7, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          )}>
            {word}
          </DriftWord>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
