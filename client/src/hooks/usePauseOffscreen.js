import { useEffect } from "react";

/**
 * Marks every element matching `selector` with `data-offscreen` while it is
 * more than one screen away from the viewport. CSS uses the attribute to pause
 * infinite animations and to hide the heavy 3D scenes (their hundreds of
 * compositor layers are re-committed every frame otherwise). The one-screen
 * margin means everything is live again before it can be seen. One shared
 * IntersectionObserver, no scroll listener.
 */
export function usePauseOffscreen(selector) {
  useEffect(() => {
    const nodes = document.querySelectorAll(selector);
    if (!nodes.length || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
        }
      },
      { rootMargin: "100% 0px 100% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [selector]);
}
