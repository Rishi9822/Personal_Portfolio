import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { memo, useMemo, useRef } from "react";

const DIM = 0.24;

const Word = memo(function Word({ children, progress, from, to }) {
  const opacity = useTransform(progress, [from, to], [DIM, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
});

/**
 * A paragraph that "reads itself": each word brightens in turn as the block
 * scrolls through the viewport, so the eye is led along the line. The words
 * are real text nodes (screen readers and crawlers get the full sentence) and
 * the effect is scroll-scrubbed, so it reverses when scrolling back up.
 * Reduced motion renders ordinary static text.
 */
export default function ScrubText({
  text,
  as: Tag = "p",
  className = "",
  offset = ["start 0.9", "end 0.55"],
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const { scrollYProgress } = useScroll({ target: ref, offset });

  if (reduce) {
    return (
      <Tag ref={ref} className={className}>
        {text}
      </Tag>
    );
  }

  const step = 1 / words.length;
  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <Word progress={scrollYProgress} from={i * step * 0.85} to={Math.min(1, i * step * 0.85 + step * 1.6)}>
            {word}
          </Word>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
