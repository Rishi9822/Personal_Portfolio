import { motion, useInView, useReducedMotion } from "framer-motion";
import { Fragment, useRef } from "react";

/**
 * Short word-by-word heading reveal. Every word slides up out of its own
 * clipped line box. Text is rendered immediately under reduced motion.
 */
export default function WordReveal({ text, as: Tag = "h2", className = "", delay = 0, id }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
        <span className="ed-word" aria-hidden="true">
          <motion.span
            className="ed-word-inner"
            initial={reduce ? false : { y: "108%" }}
            animate={reduce || inView ? { y: "0%" } : { y: "108%" }}
            transition={{ duration: 0.7, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
        {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
