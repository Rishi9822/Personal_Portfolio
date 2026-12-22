import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * The scroll-linked entrance used by the Projects cards, made reusable:
 * as the block travels up through the viewport it settles from
 * scale 1.05 -> 1, opacity 0.6 -> 1 and y 80 -> 0, driven directly by
 * scroll progress (no timers), so it reverses when scrolling back up.
 */
export default function ScrollLinked({
  children,
  className = "",
  offset = ["start end", "start 0.62"],
  y = 80,
  scaleFrom = 1.05,
  opacityFrom = 0.6,
  as = "div",
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const scale = useTransform(scrollYProgress, [0, 1], [scaleFrom, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [opacityFrom, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], [y, 0]);
  const Comp = motion[as] ?? motion.div;

  return (
    <Comp
      ref={ref}
      className={className}
      style={reduce ? undefined : { scale, opacity, y: translateY }}
    >
      {children}
    </Comp>
  );
}
