import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { memo, useRef } from "react";

const ITEMS = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "FastAPI",
  "Tailwind CSS",
  "REST APIs",
  "Git",
];

const BASE_SPEED = 2.4; // percent of one loop per second
const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

const Group = ({ hidden }) => (
  <ul className="mq-group" aria-hidden={hidden || undefined}>
    {ITEMS.map((item) => (
      <li key={item}>
        {item}
        <i aria-hidden="true" />
      </li>
    ))}
  </ul>
);

/**
 * A slow ticker of the stack that responds to scrolling: it drifts on its own,
 * speeds up with scroll velocity and flips direction when you scroll back up.
 * It only runs while on screen, animates `transform` alone, and stands still
 * under reduced motion.
 */
function Marquee() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: "100px 0px" });
  const x = useMotionValue(0);
  const direction = useRef(1);

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const translate = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return;
    const factor = boost.get();
    if (factor < -0.05) direction.current = -1;
    else if (factor > 0.05) direction.current = 1;
    const step = direction.current * BASE_SPEED * (delta / 1000);
    x.set(x.get() - (step + direction.current * Math.abs(factor) * step));
  });

  return (
    <section ref={ref} className="mq" aria-label="Technologies I work with">
      <motion.div className="mq-track" style={reduce ? undefined : { x: translate }}>
        <Group />
        {reduce ? null : <Group hidden />}
      </motion.div>
    </section>
  );
}

export default memo(Marquee);
