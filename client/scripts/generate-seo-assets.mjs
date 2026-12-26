import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { resolveSeoConfig } from "../src/lib/seo.shared.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");
const srcLibDir = path.join(projectRoot, "src", "lib");
const indexHtmlPath = path.join(projectRoot, "index.html");

const resolveMode = () => {
  const explicitMode = (process.env.MODE || process.env.VITE_USER_NODE_ENV || "").trim();
  if (explicitMode) {
    return explicitMode;
  }

  return process.env.npm_lifecycle_event === "build" ? "production" : "development";
};

const parseEnvFile = (filePath) => {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  const content = fs.readFileSync(filePath, "utf8");
  const env = {};

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) {
      continue;
    }

    const separatorIndex = line.indexOf("=");
    if (separatorIndex === -1) {
      continue;
    }

    const key = line.slice(0, separatorIndex).trim();
    let value = line.slice(separatorIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    env[key] = value;
  }

  return env;
};

const loadEnv = () => {
  const mode = resolveMode();
  const envFiles = [
    ".env",
    ".env.local",
    `.env.${mode}`,
    `.env.${mode}.local`,
  ];

  const merged = {};
  for (const envFile of envFiles) {
    Object.assign(merged, parseEnvFile(path.join(projectRoot, envFile)));
  }

  return { ...merged, ...process.env };
};

const writeFileIfChanged = (filePath, content) => {
  const current = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
  if (current === content) {
    return;
  }

  fs.writeFileSync(filePath, content, "utf8");
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const toPrettyJson = (value) => JSON.stringify(value, null, 2);

const buildHeadMarkup = (seo) => {
  const jsonLd = toPrettyJson(seo.structuredData).replace(/<\/script/gi, "<\\/script");
  const img = seo.socialImage;

  return `<!-- SEO:BEGIN -->
    <title>${escapeHtml(seo.text.title)}</title>
    <meta name="description" content="${escapeHtml(seo.text.description)}" />
    <meta name="keywords" content="${escapeHtml(seo.keywords.join(", "))}" />
    <meta name="author" content="${escapeHtml(seo.profile.fullName)}" />
    <meta name="application-name" content="${escapeHtml(seo.text.siteName)}" />
    <meta name="apple-mobile-web-app-title" content="${escapeHtml(seo.profile.fullName)}" />
    <meta name="theme-color" content="${escapeHtml(seo.themeColor)}" />
    <meta name="color-scheme" content="dark" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <meta name="format-detection" content="telephone=no" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta name="geo.region" content="IN-MH" />
    <meta name="geo.placename" content="${escapeHtml(seo.profile.location)}" />
    <meta name="geo.position" content="21.1458;79.0882" />
    <meta name="ICBM" content="21.1458, 79.0882" />
    <link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />
    <link rel="alternate" hreflang="${escapeHtml(seo.language)}" href="${escapeHtml(seo.canonicalUrl)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(seo.canonicalUrl)}" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <link rel="me" href="${escapeHtml(seo.profile.githubUrl)}" />
    <link rel="me" href="${escapeHtml(seo.profile.linkedinUrl)}" />
    <meta property="og:locale" content="${escapeHtml(seo.locale)}" />
    <meta property="og:site_name" content="${escapeHtml(seo.text.siteName)}" />
    <meta property="og:title" content="${escapeHtml(seo.text.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.text.socialDescription)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(seo.socialImageUrl)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(seo.socialImageUrl)}" />
    <meta property="og:image:alt" content="${escapeHtml(`${seo.profile.fullName}, ${seo.profile.rolePrimary} in ${seo.profile.locality}: portfolio preview`)}" />
    <meta property="og:image:type" content="${img.type}" />
    <meta property="og:image:width" content="${img.width}" />
    <meta property="og:image:height" content="${img.height}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(seo.text.title)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.text.socialDescription)}" />
    <meta name="twitter:url" content="${escapeHtml(seo.canonicalUrl)}" />
    <meta name="twitter:image" content="${escapeHtml(seo.socialImageUrl)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(`${seo.profile.fullName}, ${seo.profile.rolePrimary} in ${seo.profile.locality}: portfolio preview`)}" />
${seo.twitterCreator ? `    <meta name="twitter:creator" content="${escapeHtml(seo.twitterCreator)}" />\n` : ""}${seo.googleSiteVerification ? `    <meta name="google-site-verification" content="${escapeHtml(seo.googleSiteVerification)}" />\n` : ""}    <script type="application/ld+json">
${jsonLd}
    </script>
    <!-- SEO:END -->`;
};

const linkOrText = (item) =>
  item.url || item.codeRepository
    ? `<a href="${escapeHtml(item.url || item.codeRepository)}">${escapeHtml(item.name)}</a>`
    : escapeHtml(item.name);

/* Real content for crawlers and readers that do not run JavaScript. */
const buildNoScriptMarkup = (seo) => {
  const { projects, experience, skills } = seo.content;
  const p = seo.profile;
  return `<!-- SEO-NOSCRIPT:BEGIN -->
    <noscript>
      <header>
        <h1>${escapeHtml(seo.text.h1)}</h1>
        <p>${escapeHtml(seo.text.description)}</p>
      </header>
      <main>
        <section>
          <h2>Featured projects</h2>
          <ul>
${projects.map((item) => `            <li>${linkOrText(item)} &ndash; ${escapeHtml(item.description)} (${escapeHtml(item.tech)})</li>`).join("\n")}
          </ul>
        </section>
        <section>
          <h2>Experience</h2>
          <ul>
${experience.map((item) => `            <li><strong>${escapeHtml(item.title)}</strong>, ${escapeHtml(item.org)}. ${escapeHtml(item.text)}</li>`).join("\n")}
          </ul>
        </section>
        <section>
          <h2>Skills</h2>
          <ul>
${Object.entries(skills).map(([group, list]) => `            <li><strong>${escapeHtml(group)}:</strong> ${escapeHtml(list.join(", "))}</li>`).join("\n")}
          </ul>
        </section>
        <section>
          <h2>About</h2>
          <p>${escapeHtml(p.fullName)} is a ${escapeHtml(p.rolePrimary.toLowerCase())} and ${escapeHtml(p.roleAcademic.toLowerCase())} at ${escapeHtml(p.collegeName)}, based in ${escapeHtml(p.location)}, India.</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>
            <a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a> &middot;
            <a href="${escapeHtml(p.githubUrl)}">GitHub</a> &middot;
            <a href="${escapeHtml(p.linkedinUrl)}">LinkedIn</a>
          </p>
        </section>
      </main>
    </noscript>
    <!-- SEO-NOSCRIPT:END -->`;
};

const buildRobotsTxt = (seo) => `User-agent: *
Allow: /

Sitemap: ${seo.siteUrl}/sitemap.xml
`;

const buildSitemapXml = (seo) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <url>
    <loc>${seo.canonicalUrl}</loc>
    <lastmod>${seo.dates.modified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${seo.profileImageUrl}</image:loc>
      <image:title>${escapeHtml(`${seo.profile.fullName}, ${seo.profile.rolePrimary} in ${seo.profile.locality}`)}</image:title>
    </image:image>
    <image:image>
      <image:loc>${seo.socialImageUrl}</image:loc>
      <image:title>${escapeHtml(seo.text.siteName)}</image:title>
      <image:caption>${escapeHtml(seo.text.pageSummary)}</image:caption>
    </image:image>
  </url>
</urlset>
`;

/* llms.txt: a plain-language summary for AI search and answer engines. */
const buildLlmsTxt = (seo) => {
  const { projects, experience, skills } = seo.content;
  const p = seo.profile;
  return `# ${p.fullName}: ${p.rolePrimary} in ${p.locality}, India

> ${seo.text.description}

Portfolio: ${seo.canonicalUrl}
GitHub: ${p.githubUrl}
LinkedIn: ${p.linkedinUrl}
Email: ${p.email}

## Projects
${projects.map((item) => `- [${item.name}](${item.url || item.codeRepository}): ${item.description}`).join("\n")}

## Experience
${experience.map((item) => `- ${item.title}, ${item.org}: ${item.text}`).join("\n")}

## Skills
${Object.entries(skills).map(([group, list]) => `- ${group}: ${list.join(", ")}`).join("\n")}

## Education
- Computer science student at ${p.collegeName}
`;
};

const buildManifest = (seo) =>
  `${toPrettyJson({
    id: "/",
    lang: seo.language,
    name: seo.text.siteName,
    short_name: seo.profile.fullName,
    description: seo.text.pageSummary,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: seo.themeColor,
    theme_color: seo.themeColor,
    categories: ["portfolio", "developer", "software"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  })}
`;

// Only what the UI reads at runtime goes into the bundle.
const buildGeneratedSeoModule = (seo) => {
  const { structuredData, content, keywords, ...runtime } = seo;
  return `export const RESOLVED_SEO = Object.freeze(${toPrettyJson(runtime)});

export default RESOLVED_SEO;
`;
};

const env = loadEnv();
const seo = resolveSeoConfig(env);

const indexHtml = fs.readFileSync(indexHtmlPath, "utf8");
const nextIndexHtml = indexHtml
  .replace(/<!-- SEO:BEGIN -->[\s\S]*?<!-- SEO:END -->/, buildHeadMarkup(seo))
  .replace(/<!-- SEO-NOSCRIPT:BEGIN -->[\s\S]*?<!-- SEO-NOSCRIPT:END -->/, buildNoScriptMarkup(seo));

writeFileIfChanged(indexHtmlPath, nextIndexHtml);
writeFileIfChanged(path.join(publicDir, "robots.txt"), buildRobotsTxt(seo));
writeFileIfChanged(path.join(publicDir, "sitemap.xml"), buildSitemapXml(seo));
writeFileIfChanged(path.join(publicDir, "site.webmanifest"), buildManifest(seo));
writeFileIfChanged(path.join(publicDir, "llms.txt"), buildLlmsTxt(seo));
writeFileIfChanged(path.join(srcLibDir, "seo.generated.js"), buildGeneratedSeoModule(seo));
