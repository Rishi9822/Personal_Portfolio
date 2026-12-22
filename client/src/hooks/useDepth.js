import { useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Scroll depth for parallax: -1 when the element is entering from below,
 * +1 when it is leaving above. Layers multiply it by their own distance so
 * foreground details travel further than background shapes.
 * Returns a plain 0 under reduced motion, which leaves every layer still.
 */
export function useDepth(ref) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const depth = useTransform(scrollYProgress, [0, 1], [-1, 1]);
  return reduce ? 0 : depth;
}
