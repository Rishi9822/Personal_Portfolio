import { memo } from "react";

import IdBadge from "./editorial/IdBadge";
import ScrollLinked from "./editorial/ScrollLinked";
import SectionLabel from "./editorial/SectionLabel";
import WordReveal from "./editorial/WordReveal";
import { SEO_PROFILE } from "@/lib/seo";

const SNAPSHOT = [
  {
    q: "Who is Rishi Patel?",
    a: "Full-stack developer and CS student from Nagpur, Maharashtra, building scalable web apps with React, Node.js and clean engineering practice.",
  },
  {
    q: "Where do I study?",
    a: `${SEO_PROFILE.collegeName || "K.D.K College of Engineering, Nagpur"}.`,
  },
  {
    q: "What will you find here?",
    a: "Featured full-stack projects, internship and freelance experience, my technical stack — and the fastest way to reach me.",
  },
];

const About = () => {
  return (
    <section id="about" tabIndex="-1" className="ed-section" aria-labelledby="about-title">
      <div className="ed-wrap">
        <SectionLabel index="06" label="About" />

        <div className="ab-grid">
          <ScrollLinked>
            <IdBadge />
          </ScrollLinked>

          <div className="ab-copy">
            <WordReveal id="about-title" text="I like problems that push back." className="ed-h2" />

            <ScrollLinked>
              <p className="ed-body">
                I enjoy solving complex problems, optimising performance and continuously refining my understanding of system design and modern development practice. Beyond academics, I explore emerging technologies and build projects that challenge me to grow as an engineer.
              </p>
            </ScrollLinked>

            <ScrollLinked className="ab-snap">
              <div id="profile-faq">
                <h3 className="ab-snap-title">
                  <b>Profile snapshot</b> — a few quick answers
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(About);
