import { memo, useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const resumeUrl = new URL("../assets/Rishi Patel Resume.pdf", import.meta.url).href;

/* One word of the name. The front face holds the real text; the depth is
   a stack of empty layers whose text comes from CSS, so it is read once. */
function Word({ text, layers, late, pull = 0 }) {
  const first = text.slice(0, 1);
  const rest = text.slice(1);
  return (
    <span className={late ? "hx-word hx-word-b" : "hx-word"} style={{ "--pull": `${pull}em` }}>
      {Array.from({ length: layers }, (_, i) => {
        const k = layers - i; // deepest first
        return (
          <i
            key={k}
            className="hx-ex"
            aria-hidden="true"
            data-a={first}
            data-b={rest}
            style={{
              transform: `translateZ(${-k * 7}px)`,
              color: `hsl(11 78% ${Math.max(20, 50 - k * 3.4)}%)`,
            }}
          />
        );
      })}
      <span className="hx-face">
        <span className="hx-k">{first}</span>
        {rest}
      </span>
    </span>
  );
}

const Hero = () => {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);

  const layers = useMemo(() => {
    if (typeof window === "undefined") return 6;
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = navigator.deviceMemory ?? 8;
    return window.innerWidth < 720 || cores <= 4 || memory <= 4 ? 4 : 8;
  }, []);

  /* Pointer position (-1..1), eased. */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.9 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.9 });
  // Resting angle is slightly off-axis so the depth reads even without a mouse.
  const rotY = useTransform(sx, [-1, 1], [-13, 3]);
  const rotX = useTransform(sy, [-1, 1], [7, -1]);

  /* As the hero scrolls away the name tips back and recedes. */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const tip = useTransform(scrollYProgress, [0, 1], [0, 26], { clamp: true });
  const back = useTransform(scrollYProgress, [0, 1], [0, -260], { clamp: true });
  /* Parallax: each layer sinks at its own rate, so name, copy and buttons
     separate as you scroll. The farther back, the slower it moves. */
  const eyebrowY = useTransform(scrollYProgress, [0, 1], [0, 70], { clamp: true });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, 300], { clamp: true });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 150], { clamp: true });
  const copyFade = useTransform(scrollYProgress, [0.08, 0.5], [1, 0], { clamp: true });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    // Safety net: never leave the entrance animation waiting on the loader.
    const readyTimer = window.setTimeout(() => {
      document.documentElement.dataset.ready = "1";
      document.documentElement.dataset.settled = "1";
    }, 8000);

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !finePointer) {
      return () => window.clearTimeout(readyTimer);
    }
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    // Only listen while the hero is on screen: once it has scrolled away the
    // tilt (16 large 3D layers) would otherwise re-render on every mouse move.
    let listening = false;
    const setListening = (on) => {
      if (on === listening) return;
      listening = on;
      if (on) window.addEventListener("pointermove", onMove, { passive: true });
      else window.removeEventListener("pointermove", onMove);
    };
    const observer = new IntersectionObserver(([entry]) => setListening(entry.isIntersecting));
    observer.observe(el);
    return () => {
      window.clearTimeout(readyTimer);
      observer.disconnect();
      setListening(false);
    };
  }, [reduce, mx, my]);

  /* Reduced motion: fixed resting angle, no tracking. */
  const style = reduce ? { rotateX: 5, rotateY: -8 } : { rotateX: rotX, rotateY: rotY };

  return (
    <section id="home" ref={sectionRef} className="hx" aria-label="Introduction">
      <div className="ed-wrap hx-inner">
        <motion.div style={reduce ? undefined : { y: eyebrowY }}>
          <p className="hx-eyebrow hx-in" style={{ "--d": "0.15s" }}>
            <span>(01)</span> Portfolio <i aria-hidden="true" /> Nagpur, IN
          </p>
        </motion.div>

        <div className="hx-stage3d">
          <motion.div className="hx-tip" style={reduce ? undefined : { rotateX: tip, z: back, y: nameY }}>
            <motion.div className="hx-name" style={style}>
              <h1 className="hx-h1">
                <Word text="Rishi" layers={layers} /> <Word text="Patel" layers={layers} late pull={-0.045} />
                <span className="sr-only">, Full-Stack Developer in Nagpur, India</span>
              </h1>
            </motion.div>
          </motion.div>
        </div>

        <motion.div className="hx-copy" style={reduce ? undefined : { y: copyY, opacity: copyFade }}>
        <p className="hx-lede hx-in" style={{ "--d": "0.75s" }}>
          Full-stack developer in Nagpur. I turn ideas into fast, scalable web apps: React in front, Node.js and MongoDB behind.
        </p>

        <div className="hx-cta hx-in" style={{ "--d": "0.9s" }}>
          <a href="#projects" className="hx-btn hx-btn-solid">
            View my work <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href={resumeUrl} className="hx-btn hx-btn-line" target="_blank" rel="noopener noreferrer">
            Résumé <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Hero);
