import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, useState, useEffect, useCallback, useMemo, memo } from "react";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import SectionLabel from "@/components/editorial/SectionLabel";
import WordReveal from "@/components/editorial/WordReveal";
import { TestimonialsCard } from "@/components/ui/testimonials-card";
import { CANONICAL_URL } from "@/lib/seo";

const projects = [
  {
    id: 1,
    number: "01/03",
    title: "TimeTableIQ",
    subtitle: "Multi-Tenant SaaS Timetable Management Platform",
    label: "Multi-tenant SaaS timetable platform",
    summary:
      "Clashing lectures, double-booked rooms, spreadsheets patched by hand. TimeTableIQ generates conflict-free timetables instead. A multi-tenant SaaS with isolated institution data, role-based access and a Super Admin layer that governs every tenant.",
    stats: [
      ["0 clashes", "Conflict-free timetables, generated"],
      ["2 modes", "School and College, fully isolated data"],
      ["3 plans", "Trial · Standard · Flex subscriptions"],
    ],
    image: new URL("../assets/opt/timetableiq.webp", import.meta.url).href,
    liveUrl: "https://smarttable-management.netlify.app",
    tags: ["React", "Node.js", "Express", "MongoDB", "RBAC"],
  },
  {
    id: 3,
    number: "02/03",
    title: "eArchitect",
    subtitle: "Automated Floor Plan Generator for Irregular Plots",
    label: "Automated floor plan generator",
    summary:
      "Floor-plan tools assume a tidy rectangle. Real plots rarely are. eArchitect designs the residential layout for any irregular plot: a Python core partitions the land and optimises the space, served to a React front end through FastAPI.",
    stats: [
      ["78–91%", "Spatial efficiency on irregular plots"],
      ["BSP", "Recursive partitioning of the plot"],
      ["Shapely", "Polygon geometry in the Python core"],
    ],
    image: new URL("../assets/opt/earchitect.webp", import.meta.url).href,
    liveUrl: "#",
    githubUrl: "https://github.com/Rishi9822/eArchitect-engine",
    tags: ["React", "Express", "FastAPI", "Node.js", "Tailwind"],
  },
  {
    id: 2,
    number: "03/03",
    title: "Rishi Patel Portfolio",
    subtitle: "Personal Portfolio Website",
    label: "Personal portfolio website",
    summary:
      "The site you are on is also a project. The 3D keyboard and ID badge are pure CSS with no WebGL, and the SEO, sitemap and schema are generated at build time from one source of truth.",
    stats: [
      ["SEO", "Meta, sitemap and schema generated at build"],
      ["CSS 3D", "Keyboard and ID badge, zero WebGL"],
      ["Vite", "React, Tailwind and Framer Motion"],
    ],
    image: new URL("../assets/opt/portfolio.webp", import.meta.url).href,
    liveUrl: CANONICAL_URL,
    githubUrl: "https://github.com/Rishi9822/Personal_Portfolio",
    tags: ["React", "SEO", "Tailwind", "Framer Motion"],
  },
];

const clientProjects = [
  {
    id: "client-1",
    title: "Apna Kabadi Wala",
    description: "Scrap collection, run from one screen. Customers book a pickup online. The owner sets live scrap prices, manages orders and watches every customer request from a single admin panel.",
    image: new URL("../assets/opt/client1.webp", import.meta.url).href,
    liveUrl: "https://apnakabadiwala.com/",
  },
  {
    id: "client-2",
    title: "Dr. Shiv Clinic",
    description: "A clinic that runs on its own calendar. Patients book appointments online and follow their status live. Behind it, the admin panel confirms, cancels and completes visits, blocks out holidays and exports a monthly report.",
    image: new URL("../assets/opt/client2.webp", import.meta.url).href,
    liveUrl: "https://drshivclinic.netlify.app/",
  },
  {
    id: "client-3",
    title: "Sellestial Devs",
    description: "A software company needs a site that proves it can build one. This is a fast, responsive showcase of its services and portfolio, with clean UI, smooth navigation and tuned performance, designed to win the trust of prospective clients.",
    image: new URL("../assets/opt/client3.webp", import.meta.url).href,
    liveUrl: "https://www.sellestial.dev",
  },
];

const isLowEndClient = () => {
  if (typeof window === "undefined") return false;
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = navigator.deviceMemory ?? 8;
  return cores <= 4 || memory <= 4;
};

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "github.com";
  }
};

// One segment per project; fills as that project's slice of the scroll passes.
const IndexSegment = ({ progress, i, total, active, label, onClick }) => {
  const fill = useTransform(progress, [i / total, (i + 1) / total], [0, 1]);
  return (
    <button
      type="button"
      onClick={onClick}
      className="pj-seg"
      data-active={active || undefined}
      aria-label={`Show project ${i + 1}: ${label}`}
      aria-current={active ? "true" : undefined}
    >
      <span className="pj-seg-num">{String(i + 1).padStart(2, "0")}</span>
      <span className="pj-seg-track">
        <motion.span className="pj-seg-fill" style={{ scaleX: fill }} />
      </span>
    </button>
  );
};

const ProjectDetails = memo(function ProjectDetails({ project }) {
  const hasLive = project.liveUrl && project.liveUrl !== "#";
  const primary = hasLive
    ? { href: project.liveUrl, label: "View live project" }
    : { href: project.githubUrl, label: "View source on GitHub" };

  return (
    <article className="pj-details">
      <p className="pj-kicker">
        <span>{project.number.replace("/", " / ")}</span>
        <span aria-hidden="true">—</span>
        <span>{project.label}</span>
      </p>

      <h3 className="pj-title">{project.title}</h3>
      <p className="pj-summary">{project.summary}</p>

      <dl className="pj-stats">
        {project.stats.map(([figure, note]) => (
          <div key={figure} className="pj-stat">
            <dt>{figure}</dt>
            <dd>{note}</dd>
          </div>
        ))}
      </dl>

      <ul className="pj-tags" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="pj-links">
        <a className="ed-link" href={primary.href} target="_blank" rel="noopener noreferrer">
          {primary.label}
          <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" />
        </a>
        {hasLive && project.githubUrl ? (
          <a className="pj-source" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Github size={16} strokeWidth={1.6} aria-hidden="true" />
            Source
          </a>
        ) : null}
      </div>
    </article>
  );
});

const StickyCard = memo(function StickyCard({
  project,
  progress,
  range,
  targetScale,
  isDesktop,
  reduceMotion,
  isPriorityImage,
}) {
  const scale = useTransform(progress, range, [1.05, targetScale]);
  const opacity = useTransform(progress, range, [0.6, 1]);
  const y = useTransform(progress, range, [80, 0]);

  const motionStyle =
    reduceMotion || !isDesktop ? undefined : { scale, opacity, y };

  return (
    <div
      className={`
  ${isDesktop ? "sticky top-0 h-screen" : "relative h-auto"}
  flex items-center justify-center
`}
    >
      <motion.div
        style={motionStyle}
        className="pj-frame relative w-full sm:w-[92vw] max-w-[960px] h-[240px] sm:h-[360px] lg:h-[56vh] min-h-0 lg:min-h-[420px]"
      >
        <div className="pj-bar" aria-hidden="true">
          <span className="pj-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pj-url">{hostOf(project.liveUrl !== "#" ? project.liveUrl : project.githubUrl)}</span>
          <span className="pj-count">{project.number.replace("/", " / ")}</span>
        </div>

        <div className="pj-shot">
          <img
            src={project.image}
            alt={`${project.title}: ${project.label ?? "project"} built by Rishi Patel (screenshot)`}
            loading={isPriorityImage ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={isPriorityImage ? "high" : "auto"}
          />
          <a
            href={project.liveUrl !== "#" ? project.liveUrl : project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pj-visit"
          >
            {project.liveUrl !== "#" ? "View project" : "View source"}
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </div>
  );
});

const Projects = () => {
  const containerRef = useRef(null);
  const projectRefs = useRef([]);
  const activeProjectRef = useRef(0);

  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const [isLowEndDevice] = useState(() => isLowEndClient());
  const shouldConstrainMotion = prefersReducedMotion || isLowEndDevice;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(min-width: 1024px)");
    const updateScreen = () => setIsDesktop(media.matches);

    updateScreen();
    if (media.addEventListener) {
      media.addEventListener("change", updateScreen);
      return () => media.removeEventListener("change", updateScreen);
    }

    media.addListener(updateScreen);
    return () => media.removeListener(updateScreen);
  }, []);


  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const projectIndex = Math.floor(latest * projects.length);
      const clampedIndex = Math.max(0, Math.min(projectIndex, projects.length - 1));
      if (activeProjectRef.current !== clampedIndex) {
        activeProjectRef.current = clampedIndex;
        setActiveProject(clampedIndex);
      }
    });

    return unsubscribe;
  }, [scrollYProgress]);

  const scrollToProject = useCallback((index) => {
    projectRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, []);

  const currentProject = projects[activeProject];
  const projectRanges = useMemo(
    () =>
      projects.map((_, i) => {
        const start = i / projects.length;
        const end = (i + 1) / projects.length;
        const targetScale = isDesktop ? 1 - (projects.length - i - 1) * 0.06 : 1;
        return {
          range: isDesktop ? [start, end] : [0, 1],
          targetScale,
        };
      }),
    [isDesktop]
  );

  return (
    <>
      <section
        id="projects"
        tabIndex="-1"
        className="min-h-screen bg-background text-foreground"
        style={{ contentVisibility: "auto", containIntrinsicSize: isDesktop ? "1px 2600px" : "1px 3600px" }}
      >
        <div className="ed-wrap" style={{ paddingTop: "clamp(88px, 10vw, 148px)" }}>
          <SectionLabel index="02" label="Work" />
          <div className="pj-head">
            <WordReveal text="Work that ships." className="ed-h2" />
            <p className="pj-hint">
              Scroll to explore my work
              <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" style={{ transform: "rotate(90deg)" }} />
            </p>
          </div>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="ed-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 py-10 lg:py-14">
            {/* LEFT SIDE - Fixed Project Description */}
            <div className="relative lg:sticky lg:top-32 h-fit pr-0 lg:pr-16 hidden lg:block">
              <motion.div
                key={currentProject.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={
                  shouldConstrainMotion
                    ? { duration: 0.25, ease: "linear" }
                    : { duration: 0.6, ease: "easeOut" }
                }
                className="px-6 lg:px-0"
              >
                <ProjectDetails project={currentProject} />
              </motion.div>

              <div className="pj-index" role="group" aria-label="Project progress">
                {projects.map((project, index) => (
                  <IndexSegment
                    key={project.id}
                    progress={scrollYProgress}
                    i={index}
                    total={projects.length}
                    active={activeProject === index}
                    label={project.title}
                    onClick={() => scrollToProject(index)}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT SIDE - Sticky Card Animation */}
            <div
              ref={containerRef}
              className="relative w-full"
              style={{
                height: isDesktop ? `${projects.length * 100}vh` : "auto"
              }}
            >
              {projects.map((project, i) => {
                const { range, targetScale } = projectRanges[i];

                return (
                  <div
                    key={project.id}
                    ref={(el) => {
                      projectRefs.current[i] = el;
                    }}
                    className="space-y-6"
                  >
                    <StickyCard
                      project={project}
                      progress={scrollYProgress}
                      range={range}
                      targetScale={targetScale}
                      isDesktop={isDesktop}
                      reduceMotion={shouldConstrainMotion}
                      isPriorityImage={i === 0}
                    />

                    {/* Mobile Details */}
                    <div className="lg:hidden px-1 pb-10 pt-2">
                      <ProjectDetails project={project} />
                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        </div>
      </section>

      <section
        className="ed-section"
        aria-labelledby="client-title"
        style={{ contentVisibility: "auto", containIntrinsicSize: "1px 700px", paddingTop: 24 }}
      >
        <div className="ed-wrap">
          <p className="ed-label">
            <span>(02)</span>
            <span aria-hidden="true">—</span>
            <span>Client work</span>
          </p>
          <div className="pj-head">
            <WordReveal id="client-title" text="Built for clients." className="ed-h2" />
            <p className="pj-hint">Live sites doing real work for real businesses.</p>
          </div>
          <TestimonialsCard
            items={clientProjects}
            width={1240}
            showCounter={true}
            showNavigation={true}
            autoPlay={true}
            autoPlayInterval={8200}
            className="w-full justify-center"
          />
        </div>
      </section>
    </>
  );
};

export default Projects;

