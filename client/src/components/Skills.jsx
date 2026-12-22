import { memo, useState } from "react";

import Keyboard3D from "./editorial/Keyboard3D";
import ScrollLinked from "./editorial/ScrollLinked";
import SectionLabel from "./editorial/SectionLabel";
import WordReveal from "./editorial/WordReveal";

const GROUPS = [
  {
    cat: "lang",
    label: "Languages",
    swatch: "hsl(var(--foreground))",
    skills: ["JavaScript", "Java", "C", "HTML", "CSS"],
  },
  {
    cat: "front",
    label: "Frontend",
    swatch: "hsl(var(--primary))",
    skills: ["React", "Tailwind CSS"],
  },
  {
    cat: "back",
    label: "Backend",
    swatch: "hsl(var(--accent))",
    skills: ["Node.js", "Express", "MongoDB", "REST API"],
  },
  {
    cat: "tools",
    label: "Tools",
    swatch: "hsl(var(--sage))",
    skills: ["Git", "GitHub", "SEO"],
  },
];

const Skills = () => {
  const [active, setActive] = useState(null);

  return (
    <section id="skills" tabIndex="-1" className="ed-section" aria-labelledby="stack-title">
      <div className="ed-wrap">
        <SectionLabel index="04" label="Stack" />

        <div className="sk-head">
          <WordReveal id="stack-title" text="The keys I reach for daily." className="ed-h2" />
          <p className="ed-body sk-note">
            Everything on the board is something I have shipped with. The legend lists the same
            keys in plain words, and hovering a row lights up its group.
          </p>
        </div>

        <div className="sk-body">
          <ScrollLinked>
            <Keyboard3D active={active} />
          </ScrollLinked>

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
                  <p className="sk-list">{group.skills.join(", ")}</p>
                </li>
              ))}
            </ul>
          </ScrollLinked>
        </div>
      </div>
    </section>
  );
};

export default memo(Skills);
