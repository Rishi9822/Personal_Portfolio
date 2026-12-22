import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Scales a fixed-size "stage" (its natural size comes from CSS) down so that it
 * always fits inside its wrapper. The wrapper's height follows the scaled stage,
 * so the scene behaves as one object at every viewport width.
 */
export function useFitScale({ max = 1 } = {}) {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const [fit, setFit] = useState({ scale: 1, height: undefined });

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;
    const naturalW = stage.offsetWidth;
    const naturalH = stage.offsetHeight;
    if (!naturalW || !naturalH) return;
    const scale = Math.min(max, wrap.clientWidth / naturalW);
    setFit((prev) =>
      Math.abs(prev.scale - scale) < 0.001 && prev.height === naturalH * scale
        ? prev
        : { scale, height: naturalH * scale }
    );
  }, [max]);

  useIsoLayoutEffect(() => {
    measure();
    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return { wrapRef, stageRef, scale: fit.scale, height: fit.height };
}

/**
 * Sizes a single line of text so it spans `fill` of its container's width.
 * Re-measures once web fonts have finished loading.
 */
export function useFitText({ fill = 1, min = 24, max = 480 } = {}) {
  const boxRef = useRef(null);
  const textRef = useRef(null);
  const [size, setSize] = useState(null);

  const measure = useCallback(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;
    const probe = 100;
    const previous = text.style.fontSize;
    text.style.fontSize = `${probe}px`;
    const natural = text.scrollWidth;
    text.style.fontSize = previous;
    if (!natural) return;
    const next = Math.max(min, Math.min(max, (box.clientWidth * fill * probe) / natural));
    setSize((prev) => (prev && Math.abs(prev - next) < 0.5 ? prev : next));
  }, [fill, min, max]);

  useIsoLayoutEffect(() => {
    measure();
    const box = boxRef.current;
    if (!box || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    if (document.fonts?.ready) document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, [measure]);

  return { boxRef, textRef, size };
}
