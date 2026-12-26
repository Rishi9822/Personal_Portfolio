import { memo } from "react";

import IdBadge from "./editorial/IdBadge";
import Parallax from "./editorial/Parallax";
import ScrollLinked from "./editorial/ScrollLinked";
import ScrubText from "./editorial/ScrubText";
import SectionBand from "./editorial/SectionBand";
import SectionLabel from "./editorial/SectionLabel";
import WordReveal from "./editorial/WordReveal";
import { SEO_PROFILE } from "@/lib/seo";

const STORY =
  "I build web products the way I wish more of them were built: fast, sturdy and obvious to use. I'm a computer science student in Nagpur who spends the free hours on the hard middle of a project, the performance, the data model and the architecture, instead of stopping at 'it works'. That habit is how a multi-tenant SaaS platform and a Python-powered CAD engine ended up in my portfolio.";

const SNAPSHOT = [
  {
    q: "Where am I based?",
    a: "Nagpur, Maharashtra, India, and comfortable working remotely with clients and teams.",
  },
  {
    q: "What am I studying?",
    a: `Computer Science at ${SEO_PROFILE.collegeName || "K.D.K College of Engineering, Nagpur"}.`,
  },
  {
    q: "What do I build with?",
    a: "React, Node.js, Express and MongoDB, plus FastAPI when a project needs a Python core.",
  },
  {
    q: "What am I open to?",
    a: "Full-stack roles, internships and freelance projects. If you have a problem worth solving, the form below is the fastest way to reach me.",
  },
];

const About = () => {
  return (
    <section id="about" tabIndex="-1" className="ed-section ed-section--clip ed-section--band" aria-labelledby="about-title">
      <SectionBand word="About" />
      <div className="ed-wrap">
        <SectionLabel index="05" label="About" />

        <div className="ab-grid">
          <Parallax speed={0.08}>
            <ScrollLinked>
              <IdBadge />
            </ScrollLinked>
          </Parallax>

          <Parallax className="ab-copy" speed={-0.2}>
            <WordReveal id="about-title" text="I like problems that push back." className="ed-h2" drift />

            <ScrubText className="ed-body" text={STORY} />

            <ScrollLinked className="ab-snap">
              <div id="profile-faq">
                <h3 className="ab-snap-title">
                  <b>At a glance</b> — the short version
                </h3>
                <ul className="ab-qa">
                  {SNAPSHOT.map((item) => (
                    <li key={item.q}>
                      <h4 className="ab-q">{item.q}</h4>
                      <p className="ab-a">{item.a}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollLinked>
          </Parallax>
        </div>
      </div>
    </section>
  );
};

export default memo(About);
