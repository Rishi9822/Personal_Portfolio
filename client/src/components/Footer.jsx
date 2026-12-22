import { memo, useCallback, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { useFitText } from "@/hooks/useFitScale";
import { SEO_PROFILE } from "@/lib/seo";

const resumeUrl = new URL("../assets/Rishi Patel Resume.pdf", import.meta.url).href;

const INDEX_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#skills" },
  { label: "About", href: "#about" },
];

const ELSEWHERE_LINKS = [
  { label: "GitHub", href: SEO_PROFILE.githubUrl, external: true },
  { label: "LinkedIn", href: SEO_PROFILE.linkedinUrl, external: true },
  { label: "Résumé", href: resumeUrl, external: true },
  { label: "Email", href: `mailto:${SEO_PROFILE.email}` },
];

function Footer() {
  const reduce = useReducedMotion();
  const year = useMemo(() => new Date().getFullYear(), []);
  const { boxRef, textRef, size } = useFitText({ fill: 0.985, min: 36, max: 520 });

  const toTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [reduce]);

  return (
    <footer className="ft">
      <div className="ed-wrap">
        <motion.div
          className="ft-rule"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="ft-top">
          <div className="ft-brand">
            <a className="ft-name" href="#home">
              Rishi Patel
            </a>
            <p>
              Building elegant, high-performance digital experiences with modern frontend and
              full-stack tools.
            </p>
          </div>

          <div className="ft-cols">
            <nav aria-label="Index">
              <h3>Index</h3>
              <ul>
                {INDEX_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Elsewhere">
              <h3>Elsewhere</h3>
              <ul>
                {ELSEWHERE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="ft-bar">
          <p style={{ margin: 0 }}>
            © {year} Rishi Patel · Built in Nagpur, India
          </p>
          <button type="button" className="ft-top-btn" onClick={toTop}>
            Back to top ↑
          </button>
        </div>

        <div ref={boxRef} className="ft-word-box" aria-hidden="true">
          <span
            ref={textRef}
            className="ft-word"
            style={size ? { fontSize: `${size}px` } : undefined}
          >
            rishi patel
          </span>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
