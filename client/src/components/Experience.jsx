import { memo } from "react";
import { ArrowDown } from "lucide-react";

import ScrollLinked from "./editorial/ScrollLinked";
import SectionLabel from "./editorial/SectionLabel";
import WordReveal from "./editorial/WordReveal";

const resumeUrl = new URL("../assets/Rishi Patel Resume.pdf", import.meta.url).href;

const ROLES = [
  {
    id: "freelance",
    title: "Full-Stack Developer",
    company: "Freelance",
    location: "Remote",
    period: "Jun 2024 — Present",
    current: true,
    description:
      "Developed full-stack web applications for clients including business websites, booking systems, and management platforms. Handled complete project lifecycle from requirement analysis and UI design to backend development and deployment.",
  },
  {
    id: "motioncut",
    title: "Web Developer Intern",
    company: "MotionCut",
    location: "Remote",
    period: "Apr 2024 — Jun 2024",
    description:
      "Completed a task-based web development internship involving real-world project assignments including website layouts, interactive features, and frontend-backend integration basics.",
  },
  {
    id: "virtunexa",
    title: "Frontend Developer Intern",
    company: "VirtuNexa",
    location: "Remote",
    period: "Jan 2024 — Mar 2024",
    description:
      "Completed a task-based frontend development internship focused on building responsive interfaces and implementing modern UI components based on structured project assignments.",
  },
];

const Experience = () => (
  <section id="experience" tabIndex="-1" className="ed-section" aria-labelledby="experience-title">
    <div className="ed-wrap">
      <SectionLabel index="03" label="Experience" />

      <div className="xp-grid">
        <div className="xp-intro">
          <WordReveal id="experience-title" text="Shipping since 2024, remote-first." className="ed-h2" />
          <p className="ed-body">
            Client work from the first week, plus two internships where I learned to build against
            a brief and a deadline. Every role below was done remotely.
          </p>
          <a className="ed-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">
            Full résumé (PDF)
            <ArrowDown size={18} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <ol className="xp-list">
          {ROLES.map((role) => (
            <li key={role.id}>
              <ScrollLinked as="article" className="xp-role">
                <div className="xp-when">
                  <span>{role.period}</span>
                  {role.current ? (
                    <span className="xp-pill">
                      <i aria-hidden="true" />
                      Current
                    </span>
                  ) : null}
                </div>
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

export default memo(Experience);
