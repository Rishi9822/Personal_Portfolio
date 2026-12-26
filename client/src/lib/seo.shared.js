/* ------------------------------------------------------------------ */
/* Single source of truth for SEO.                                     */
/* Imported by the app (via seo.generated.js) and by                   */
/* scripts/generate-seo-assets.mjs, which writes the <head>, JSON-LD,  */
/* robots.txt, sitemap.xml, llms.txt and the web manifest at build.    */
/* ------------------------------------------------------------------ */

const DEFAULT_SITE_URL = "https://rishiwebfolio.netlify.app";
// "Last modified" follows the build, so sitemap + JSON-LD never go stale.
const DEFAULT_UPDATED_AT = new Date().toISOString().slice(0, 10);

const OG_IMAGE = Object.freeze({ path: "/og-image.jpg", width: 1200, height: 630, type: "image/jpeg" });
const PORTRAIT_IMAGE = Object.freeze({ path: "/photo.webp", width: 720, height: 1080 });

const BASE_DEFAULTS = Object.freeze({
  siteUrl: DEFAULT_SITE_URL,
  siteName: "Rishi Patel Portfolio",
  fullName: "Rishi Patel",
  givenName: "Rishi",
  familyName: "Patel",
  rolePrimary: "Full-Stack Developer",
  roleSecondary: "MERN Stack Developer",
  roleAcademic: "Computer Science Student",
  email: "rishipatel9822@gmail.com",
  location: "Nagpur, Maharashtra",
  locality: "Nagpur",
  region: "Maharashtra",
  countryCode: "IN",
  countryName: "India",
  collegeName: "K.D.K. College of Engineering, Nagpur",
  githubUrl: "https://github.com/Rishi9822",
  linkedinUrl: "https://linkedin.com/in/rishi-patel-091226291",
  twitterHandle: "",
  locale: "en_IN",
  language: "en-IN",
  themeColor: "#12110E",
  googleSiteVerification: "_wBgAAEYC3tGjoN6upKqxEmTzd_4sghYRzKG7Plr9Q0",
  updatedAt: DEFAULT_UPDATED_AT,
});

/* Facts that appear on the page. Used for JSON-LD and the no-JS fallback,
   so crawlers that never run JavaScript still read the real content.   */
const PROJECTS = Object.freeze([
  {
    name: "TimeTableIQ",
    kind: "WebApplication",
    url: "https://smarttable-management.netlify.app",
    description:
      "Multi-tenant SaaS platform that generates conflict-free timetables for schools and colleges, with role-based access and a Super Admin layer.",
    tech: "React, Node.js, Express, MongoDB",
  },
  {
    name: "eArchitect",
    kind: "SoftwareSourceCode",
    codeRepository: "https://github.com/Rishi9822/eArchitect-engine",
    language: "Python",
    description:
      "Full-stack CAD engine that automates residential floor plans for irregular plots, using a Python core served through FastAPI to a React front end.",
    tech: "React, FastAPI, Python, Shapely",
  },
  {
    name: "Rishi Patel Portfolio",
    kind: "SoftwareSourceCode",
    codeRepository: "https://github.com/Rishi9822/Personal_Portfolio",
    language: "JavaScript",
    selfUrl: true,
    description:
      "This portfolio: a React, Vite and Framer Motion site with CSS 3D scroll effects, generated SEO and a focus on performance.",
    tech: "React, Vite, Tailwind CSS, Framer Motion",
  },
  {
    name: "Apna Kabadi Wala",
    kind: "WebSite",
    url: "https://apnakabadiwala.com/",
    description:
      "Client project: full-stack site for a scrap collection business with online pickup booking, dynamic scrap pricing and an admin panel.",
    tech: "Full-stack web application",
  },
  {
    name: "Dr. Shiv Clinic",
    kind: "WebSite",
    url: "https://drshivclinic.netlify.app/",
    description:
      "Client project: clinic management site with online appointment booking, real-time status tracking and an admin panel with monthly reports.",
    tech: "Full-stack web application",
  },
  {
    name: "Sellestial Devs",
    kind: "WebSite",
    url: "https://www.sellestial.dev",
    description:
      "Client project: modern, responsive website for a software development company that showcases its services and portfolio.",
    tech: "React, responsive web design",
  },
]);

const EXPERIENCE = Object.freeze([
  { title: "Full-Stack Developer", org: "Freelance (remote)", text: "Client websites, booking systems and management platforms, from requirements and UI design to backend and deployment." },
  { title: "Web Developer Intern", org: "MotionCut (remote)", text: "Task-based internship building website layouts, interactive features and frontend-backend integrations." },
  { title: "Frontend Developer Intern", org: "VirtuNexa (remote)", text: "Task-based internship building responsive interfaces and modern UI components." },
]);

const SKILLS = Object.freeze({
  Languages: ["JavaScript", "Java", "C", "HTML", "CSS"],
  Frontend: ["React", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "MongoDB", "REST APIs"],
  Tools: ["Git", "GitHub", "SEO"],
});

const trimValue = (value) => (typeof value === "string" ? value.trim() : "");

const normalizeUrl = (value) => {
  const trimmed = trimValue(value);
  if (!trimmed) {
    return BASE_DEFAULTS.siteUrl;
  }

  return trimmed.replace(/\/+$/, "");
};

const normalizeDate = (value) => {
  const trimmed = trimValue(value);
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }

  return BASE_DEFAULTS.updatedAt;
};

const splitCsv = (value) =>
  trimValue(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const dedupeStrings = (values) => {
  const seen = new Set();
  return values.filter((value) => {
    const key = value.toLowerCase();
    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
};

const buildCollegeVariants = (collegeName, csvAliases = "") => {
  if (!collegeName) {
    return [];
  }

  const aliases = [collegeName, ...splitCsv(csvAliases)];
  const normalizedName = collegeName.toLowerCase();

  if (/k\s*\.?\s*d\s*\.?\s*k/.test(normalizedName)) {
    aliases.push(
      "KDK College",
      "KDK College of Engineering",
      "KDK College Nagpur",
      "K.D.K College of Engineering",
      "K.D.K. College of Engineering",
      "K.D.K. College of Engineering, Nagpur",
    );
  }

  return dedupeStrings(aliases);
};

/** Cut at a word boundary so a meta description never ends mid-word. */
const clip = (text, max) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

export const resolveSeoConfig = (env = {}) => {
  const siteUrl = normalizeUrl(env.VITE_SITE_URL || BASE_DEFAULTS.siteUrl);
  const canonicalUrl = `${siteUrl}/`;
  const socialImageUrl = `${siteUrl}${OG_IMAGE.path}`;
  const profileImageUrl = `${siteUrl}${PORTRAIT_IMAGE.path}`;
  const collegeName = trimValue(env.VITE_COLLEGE_NAME || BASE_DEFAULTS.collegeName);
  const collegeVariants = buildCollegeVariants(collegeName, env.VITE_COLLEGE_ALIASES || "");
  const collegeShortName =
    collegeVariants.find((value) => /^kdk college$/i.test(value)) ||
    collegeVariants.find((value) => /kdk/i.test(value)) ||
    collegeVariants[0] ||
    "";
  const collegeBrief =
    collegeVariants.find((value) => /^kdk college of engineering$/i.test(value)) || collegeName;
  const twitterHandle = trimValue(env.VITE_TWITTER_HANDLE || BASE_DEFAULTS.twitterHandle).replace(/^@/, "");
  const locale = trimValue(env.VITE_SITE_LOCALE || BASE_DEFAULTS.locale) || BASE_DEFAULTS.locale;
  const language = trimValue(env.VITE_SITE_LANGUAGE || BASE_DEFAULTS.language) || BASE_DEFAULTS.language;
  const updatedAt = normalizeDate(env.VITE_SITE_UPDATED_AT || BASE_DEFAULTS.updatedAt);

  const profile = Object.freeze({
    fullName: BASE_DEFAULTS.fullName,
    givenName: BASE_DEFAULTS.givenName,
    familyName: BASE_DEFAULTS.familyName,
    rolePrimary: BASE_DEFAULTS.rolePrimary,
    roleSecondary: BASE_DEFAULTS.roleSecondary,
    roleAcademic: BASE_DEFAULTS.roleAcademic,
    email: BASE_DEFAULTS.email,
    location: BASE_DEFAULTS.location,
    locality: BASE_DEFAULTS.locality,
    region: BASE_DEFAULTS.region,
    countryCode: BASE_DEFAULTS.countryCode,
    countryName: BASE_DEFAULTS.countryName,
    collegeName,
    collegeShortName,
    collegeVariants,
    collegeSearchLabel:
      collegeName && collegeShortName && collegeShortName !== collegeName
        ? `${collegeName} (${collegeShortName})`
        : collegeName,
    githubUrl: BASE_DEFAULTS.githubUrl,
    linkedinUrl: BASE_DEFAULTS.linkedinUrl,
    twitterHandle,
  });

  /* Name first (what people search), then the role + city that
     distinguish this Rishi Patel from every other one. ~60 chars.   */
  const title = `${profile.fullName} | ${profile.rolePrimary} in ${profile.locality} – MERN Portfolio`;
  const description = clip(
    `${profile.fullName} – full-stack MERN developer in ${profile.locality}. CS student at ${collegeBrief}. See React and Node.js projects, experience and résumé.`,
    158,
  );
  const text = Object.freeze({
    siteName: BASE_DEFAULTS.siteName,
    title,
    description,
    socialDescription: `Full-stack MERN developer in ${profile.locality} building scalable React and Node.js web apps. Browse projects, experience and résumé.`,
    pageSummary: `${profile.fullName} Portfolio: full-stack projects, experience and skills of a MERN developer in ${profile.locality}, studying at ${profile.collegeSearchLabel || profile.location}.`,
    h1: `${profile.fullName}, ${profile.rolePrimary} in ${profile.locality}, India`,
  });

  /* Google ignores meta keywords; Bing barely reads them. Kept short and
     relevant rather than a long stuffed list.                           */
  const keywords = dedupeStrings(
    [
      profile.fullName,
      `${profile.fullName} portfolio`,
      `${profile.fullName} full stack developer`,
      `full stack developer ${profile.locality}`,
      `MERN stack developer ${profile.locality}`,
      `React developer ${profile.locality}`,
      "Node.js developer",
      `web developer ${profile.locality}`,
      collegeBrief,
      "freelance web developer India",
    ].filter(Boolean),
  );

  const personId = `${canonicalUrl}#person`;
  const collegeId = `${canonicalUrl}#college`;
  const websiteId = `${canonicalUrl}#website`;
  const profilePageId = `${canonicalUrl}#profile`;
  const projectsId = `${canonicalUrl}#featured-projects`;
  const ogImage = {
    "@type": "ImageObject",
    "@id": `${canonicalUrl}#primaryimage`,
    url: socialImageUrl,
    width: OG_IMAGE.width,
    height: OG_IMAGE.height,
  };

  const projectItem = (project) => {
    const item = {
      "@type": project.kind,
      name: project.name,
      description: project.description,
      creator: { "@id": personId },
    };
    const url = project.selfUrl ? canonicalUrl : project.url;
    if (url) item.url = url;
    if (project.codeRepository) item.codeRepository = project.codeRepository;
    if (project.language) item.programmingLanguage = project.language;
    if (project.kind === "WebApplication") item.applicationCategory = "BusinessApplication";
    if (project.kind === "WebApplication") item.operatingSystem = "Any (web browser)";
    return item;
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollegeOrUniversity",
        "@id": collegeId,
        name: profile.collegeName,
        alternateName: profile.collegeVariants.filter((item) => item !== profile.collegeName),
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.locality,
          addressRegion: profile.region,
          addressCountry: profile.countryCode,
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.fullName,
        givenName: profile.givenName,
        familyName: profile.familyName,
        url: canonicalUrl,
        image: {
          "@type": "ImageObject",
          url: profileImageUrl,
          width: PORTRAIT_IMAGE.width,
          height: PORTRAIT_IMAGE.height,
        },
        description: `${profile.rolePrimary} (MERN) based in ${profile.location}, India. Computer science student at ${profile.collegeName}.`,
        jobTitle: profile.rolePrimary,
        hasOccupation: {
          "@type": "Occupation",
          name: profile.rolePrimary,
          occupationLocation: { "@type": "City", name: profile.locality },
          skills: "React, Node.js, Express, MongoDB, REST APIs, JavaScript",
        },
        email: `mailto:${profile.email}`,
        mainEntityOfPage: { "@id": profilePageId },
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.locality,
          addressRegion: profile.region,
          addressCountry: profile.countryCode,
        },
        homeLocation: { "@type": "Place", name: profile.location },
        affiliation: { "@id": collegeId },
        knowsAbout: [
          "Full-Stack Development",
          "MERN Stack",
          "React",
          "Node.js",
          "Express.js",
          "MongoDB",
          "REST API Development",
          "JavaScript",
          "Tailwind CSS",
          "Web Performance",
          "Search Engine Optimization",
        ],
        sameAs: [profile.githubUrl, profile.linkedinUrl],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: text.siteName,
        alternateName: [profile.fullName],
        url: canonicalUrl,
        inLanguage: language,
        publisher: { "@id": personId },
      },
      ogImage,
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: canonicalUrl,
        name: text.title,
        description: text.description,
        inLanguage: language,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: { "@id": ogImage["@id"] },
        image: { "@id": ogImage["@id"] },
        hasPart: { "@id": projectsId },
        dateModified: updatedAt,
      },
      {
        "@type": "ItemList",
        "@id": projectsId,
        name: `Featured projects by ${profile.fullName}`,
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: projectItem(project),
        })),
      },
    ],
  };

  return {
    siteUrl,
    canonicalUrl,
    socialImageUrl,
    socialImage: OG_IMAGE,
    profileImageUrl,
    locale,
    language,
    themeColor: BASE_DEFAULTS.themeColor,
    googleSiteVerification:
      trimValue(env.VITE_GOOGLE_SITE_VERIFICATION || BASE_DEFAULTS.googleSiteVerification) ||
      "",
    twitterCreator: twitterHandle ? `@${twitterHandle}` : "",
    dates: {
      modified: updatedAt,
    },
    profile,
    text,
    keywords,
    content: {
      projects: PROJECTS,
      experience: EXPERIENCE,
      skills: SKILLS,
    },
    structuredData,
  };
};

export { DEFAULT_SITE_URL, DEFAULT_UPDATED_AT };
