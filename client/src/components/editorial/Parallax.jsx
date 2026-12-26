import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const NARROW_QUERY = "(max-width: 719px)";

const useIsNarrow = () => {
  const [narrow] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(NARROW_QUERY).matches
  );
  return narrow;
};

/**
 * Depth by scroll speed.
 *
 * A layer's offset is `speed` times its distance from the viewport centre, so
 * it sits exactly where the layout puts it when centred on screen and drifts
 * away from that as it enters or leaves. That makes the effect independent of
 * the block's size:
 *
 *   speed > 0  the layer lags behind the page (reads as further away)
 *   speed < 0  the layer runs ahead of the page (reads as closer)
 *   0.1        about a tenth of the page's own travel; 0.2+ is bold
 *
 * Only `transform` changes, driven by scroll progress (no timers, no state,
 * no layout reads while scrolling: the block's size is cached by a
 * ResizeObserver). Speeds are halved on phones and ignored under reduced motion.
 */
export default function Parallax({ children, speed = 0.1, className = "", as = "div", ...rest }) {
  const ref = useRef(null);
  const span = useMotionValue(0); // block height + viewport height, cached
  const reduce = useReducedMotion();
  const narrow = useIsNarrow();
  const k = reduce ? 0 : narrow ? speed * 0.5 : speed;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform([scrollYProgress, span], ([p, total]) => -k * (1 - 2 * p) * (total / 2));

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => span.set(el.offsetHeight + window.innerHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [span]);

  const Comp = motion[as] ?? motion.div;
  return (
    <Comp ref={ref} className={className} style={k ? { y } : undefined} {...rest}>
      {children}
    </Comp>
  );
}
