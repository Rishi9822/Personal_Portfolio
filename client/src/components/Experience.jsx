import { memo, useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { ArrowDown } from "lucide-react";

import Parallax from "./editorial/Parallax";
import ScrollLinked from "./editorial/ScrollLinked";
import ScrubText from "./editorial/ScrubText";
import SectionBand from "./editorial/SectionBand";
import SectionLabel from "./editorial/SectionLabel";
import WordReveal from "./editorial/WordReveal";

const resumeUrl = new URL("../assets/Rishi Patel Resume.pdf", import.meta.url).href;

const ROLES = [
  {
    id: "freelance",
    title: "Full-Stack Developer",
    company: "Freelance",
    location: "Remote",
    period: "Jul 2025 — Present",
    current: true,
    description:
      "I take clients from a rough idea to a live product, owning every step: requirements, UI design, backend and deployment. So far that means a pickup-booking platform for Apna Kabadi Wala, a clinic management system for Dr. Shiv Clinic and a company website for Sellestial Devs.",
  },
  {
    id: "motioncut",
    title: "Web Developer Intern",
    company: "MotionCut",
    location: "Remote",
    period: "Feb 2025 — Mar 2025",
    description:
      "Worked through real project briefs on a deadline: building page layouts and interactive features, and making my first frontend-to-backend connections work end to end.",
  },
  {
    id: "virtunexa",
    title: "Frontend Developer Intern",
    company: "VirtuNexa",
    location: "Remote",
    period: "Feb 2025 — Mar 2025",
    description:
      "Built responsive interfaces and reusable UI components to structured briefs, learning to write frontend code that holds up on every screen and that other developers can build on.",
  },
];

const INTRO =
  "Two internships taught me to deliver against a brief and a deadline. Since July 2025 I've done it for paying clients: scoping, designing, building and deploying real products, all remotely.";

const Experience = () => {
  const listRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.55"] });

  return (
  <section id="experience" tabIndex="-1" className="ed-section ed-section--clip ed-section--band" aria-labelledby="experience-title">
    <SectionBand word="Experience" />
    <div className="ed-wrap">
      <SectionLabel index="03" label="Experience" />

      <div className="xp-grid">
        <div className="xp-intro">
          <WordReveal id="experience-title" text="Shipping since 2025, remote-first." className="ed-h2" drift />
          <ScrubText className="ed-body" text={INTRO} />
          <a className="ed-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">
            Full résumé (PDF)
            <ArrowDown size={18} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <ol className="xp-list" ref={listRef}>
          <li className="xp-rail" aria-hidden="true">
            <motion.i style={reduce ? { scaleY: 1 } : { scaleY: scrollYProgress }} />
          </li>
          {ROLES.map((role) => (
            <li key={role.id}>
              <ScrollLinked as="article" className="xp-role">
                <Parallax className="xp-when" speed={-0.1}>
                  <span>{role.period}</span>
                  {role.current ? (
                    <span className="xp-pill">
                      <i aria-hidden="true" />
                      Current
                    </span>
                  ) : null}
                </Parallax>
                <div>
                  <h3 className="xp-title">{role.title}</h3>
                  <p className="xp-org">
                    {role.company} <span>· {role.location}</span>
                  </p>
                  <p className="xp-desc">{role.description}</p>
                </div>
              </ScrollLinked>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
  );
};

export default memo(Experience);
