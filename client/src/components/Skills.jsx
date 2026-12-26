import { memo, useState } from "react";

import Keyboard3D from "./editorial/Keyboard3D";
import Parallax from "./editorial/Parallax";
import ScrollLinked from "./editorial/ScrollLinked";
import ScrubText from "./editorial/ScrubText";
import SectionBand from "./editorial/SectionBand";
import SectionLabel from "./editorial/SectionLabel";
import WordReveal from "./editorial/WordReveal";

const GROUPS = [
  {
    cat: "lang",
    label: "Languages",
    swatch: "hsl(var(--foreground))",
    skills: ["JavaScript", "Java", "C", "HTML", "CSS"],
    why: "The fundamentals, from the browser to data structures.",
  },
  {
    cat: "front",
    label: "Frontend",
    swatch: "hsl(var(--primary))",
    skills: ["React", "Tailwind CSS"],
    why: "Responsive interfaces that feel quick and look intentional.",
  },
  {
    cat: "back",
    label: "Backend",
    swatch: "hsl(var(--accent))",
    skills: ["Node.js", "Express", "MongoDB", "REST API"],
    why: "APIs, auth and data models built to scale.",
  },
  {
    cat: "tools",
    label: "Tools",
    swatch: "hsl(var(--sage))",
    skills: ["Git", "GitHub", "SEO"],
    why: "Clean history, smooth hand-offs and sites people can actually find.",
  },
];

const NOTE =
  "This is not a logo wall. Every key is a tool I've shipped something with. Hover a row to light up its keys.";

const Skills = () => {
  const [active, setActive] = useState(null);

  return (
    <section id="skills" tabIndex="-1" className="ed-section ed-section--clip ed-section--band" aria-labelledby="stack-title">
      <SectionBand word="Stack" reverse />
      <div className="ed-wrap">
        <SectionLabel index="04" label="Stack" />

        <div className="sk-head">
          <WordReveal id="stack-title" text="The keys I reach for daily." className="ed-h2" drift />
          <Parallax speed={-0.1}>
            <ScrubText className="ed-body sk-note" text={NOTE} />
          </Parallax>
        </div>

        <div className="sk-body">
          <Parallax speed={0.08}>
            <ScrollLinked>
              <Keyboard3D active={active} />
            </ScrollLinked>
          </Parallax>

          <Parallax speed={-0.24}>
          <ScrollLinked>
            <ul className="sk-legend">
              {GROUPS.map((group) => (
                <li
                  key={group.cat}
                  className="sk-row"
                  onMouseEnter={() => setActive(group.cat)}
                  onMouseLeave={() => setActive(null)}
                >
                  <span className="sk-tag">
                    <i style={{ "--swatch": group.swatch }} aria-hidden="true" />
                    {group.label}
                  </span>
                  <div>
                    <p className="sk-list">{group.skills.join(", ")}</p>
                    <p className="sk-why">{group.why}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollLinked>
          </Parallax>
        </div>
      </div>
    </section>
  );
};

export default memo(Skills);
