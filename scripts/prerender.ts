import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EDUCATION } from "../src/data/education.ts";
import { PROJECT_INFO } from "../src/data/projectinfo.ts";
import { PROJECTS } from "../src/data/projects.ts";
import { SKILL_GROUPS } from "../src/data/skills.ts";
import { loadEnv } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = loadEnv("production", root, "VITE_");
if (!process.env.VITE_SITE_URL && env.VITE_SITE_URL) {
  process.env.VITE_SITE_URL = env.VITE_SITE_URL;
}

const {
  getMetaDescription,
  getSocialImageUrl,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_IMAGE,
  SITE_LINKS,
  SITE_NAME,
  SITE_ROLE,
  SITE_TITLE,
  SITE_URL,
} = await import("../src/data/site.ts");

const dist = path.join(root, "dist");
const publicDir = path.join(root, "public");
const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

function replaceOrInsert(
  html: string,
  pattern: RegExp,
  replacement: string,
): string {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace(/<\/head>/i, `    ${replacement}\n  </head>`);
}

function setMeta(
  html: string,
  key: "name" | "property",
  name: string,
  value: string,
) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<meta\\s+${key}=["']${escapedName}["'][^>]*>`,
    "i",
  );
  const tag = `<meta ${key}="${escapeHtml(name)}" content="${escapeHtml(value)}" />`;
  return replaceOrInsert(html, pattern, tag);
}

function setCanonical(html: string, url: string): string {
  return replaceOrInsert(
    html,
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
  );
}

function setTitle(html: string, title: string): string {
  return replaceOrInsert(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`,
  );
}

function setJsonLd(html: string, id: string, value: unknown): string {
  const pattern = new RegExp(
    `<script\\s+id=["']${id}["'][^>]*>[\\s\\S]*?<\\/script>`,
    "i",
  );
  const json = JSON.stringify(value).replaceAll("<", "\\u003c");
  return replaceOrInsert(
    html,
    pattern,
    `<script id="${id}" type="application/ld+json">${json}</script>`,
  );
}

function portfolioNoscript(): string {
  const projectItems = PROJECTS.map(
    (project) =>
      `<li><a href="/projects/${encodeURIComponent(project.slug)}">${escapeHtml(project.title)}</a> — ${escapeHtml(PROJECT_INFO[project.slug]?.tagline ?? PROJECT_INFO[project.slug]?.overview ?? "")}</li>`,
  ).join("");

  return `<noscript id="portfolio-noscript">
  <section aria-label="Portfolio information" style="max-width:64rem;margin:4rem auto;padding:1.5rem;color:#e8ecf8;font:1rem/1.6 sans-serif">
    <h1>${escapeHtml(SITE_NAME)}</h1>
    <p>${escapeHtml(SITE_ROLE)}</p>
    <p>${escapeHtml(SITE_DESCRIPTION)}</p>
    <nav aria-label="Profile links">
      <a href="${escapeHtml(SITE_LINKS.github)}">GitHub</a> ·
      <a href="${escapeHtml(SITE_LINKS.linkedin)}">LinkedIn</a> ·
      <a href="${escapeHtml(SITE_LINKS.resume)}">Resume</a> ·
      <a href="mailto:${escapeHtml(SITE_EMAIL)}">Email</a>
    </nav>
    <h2>Projects</h2>
    <ul>${projectItems}</ul>
  </section>
</noscript>`;
}

function setNoscript(html: string): string {
  const block = portfolioNoscript();
  const pattern =
    /<noscript\s+id=["']portfolio-noscript["'][^>]*>[\s\S]*?<\/noscript>/i;
  if (pattern.test(html)) return html.replace(pattern, block);
  return html.replace(/<\/body>/i, `  ${block}\n  </body>`);
}

function personJsonLd() {
  const alumniOf = EDUCATION.filter((item) => item.status === "Completed").map(
    (item) => ({
      "@type": "EducationalOrganization",
      name: item.institution,
    }),
  );
  const person: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    jobTitle: "AI / Machine Learning Engineer",
    url: `${SITE_URL}/`,
    image: new URL(SITE_IMAGE, `${SITE_URL}/`).href,
    email: `mailto:${SITE_EMAIL}`,
    sameAs: [SITE_LINKS.github, SITE_LINKS.linkedin],
    knowsAbout: [
      ...new Set(
        SKILL_GROUPS.flatMap((group) => group.items.map((skill) => skill.name)),
      ),
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mangalore",
      addressCountry: "IN",
    },
  };
  if (alumniOf.length > 0) person.alumniOf = alumniOf;
  return person;
}

let rootHtml = await readFile(path.join(dist, "index.html"), "utf8");
rootHtml = setTitle(rootHtml, SITE_TITLE);
rootHtml = setMeta(rootHtml, "name", "description", SITE_DESCRIPTION);
rootHtml = setCanonical(rootHtml, `${SITE_URL}/`);
rootHtml = setMeta(rootHtml, "property", "og:url", `${SITE_URL}/`);
rootHtml = setMeta(rootHtml, "property", "og:title", SITE_TITLE);
rootHtml = setMeta(rootHtml, "property", "og:description", SITE_DESCRIPTION);
rootHtml = setMeta(
  rootHtml,
  "property",
  "og:image",
  new URL(SITE_IMAGE, `${SITE_URL}/`).href,
);
rootHtml = setMeta(rootHtml, "name", "twitter:title", SITE_TITLE);
rootHtml = setMeta(rootHtml, "name", "twitter:description", SITE_DESCRIPTION);
rootHtml = setMeta(
  rootHtml,
  "name",
  "twitter:image",
  new URL(SITE_IMAGE, `${SITE_URL}/`).href,
);
rootHtml = setJsonLd(rootHtml, "person-jsonld", personJsonLd());
rootHtml = setNoscript(rootHtml);
await writeFile(path.join(dist, "index.html"), rootHtml);

for (const project of PROJECTS) {
  const info = PROJECT_INFO[project.slug];
  if (!info) throw new Error(`Missing project info for ${project.slug}`);

  const route = `/projects/${project.slug}`;
  const title = `${project.title} — ${SITE_NAME}`;
  const description = getMetaDescription(info.tagline ?? info.overview ?? "");
  const canonical = `${SITE_URL}${route}`;
  const cover = info.media?.cover ?? project.media?.cover;
  const imagePath = cover
    ? path.join(publicDir, cover.replace(/^\/+/, ""))
    : "";
  const socialImage =
    cover &&
    /\.(?:jpe?g|png)$/i.test(cover) &&
    imagePath &&
    existsSync(imagePath)
      ? getSocialImageUrl(cover)
      : new URL(SITE_IMAGE, `${SITE_URL}/`).href;

  let html = rootHtml;
  html = setTitle(html, title);
  html = setMeta(html, "name", "description", description);
  html = setCanonical(html, canonical);
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:image", socialImage);
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);
  html = setMeta(html, "name", "twitter:image", socialImage);
  html = setJsonLd(html, "project-jsonld", {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description,
    url: canonical,
    author: {
      "@type": "Person",
      name: SITE_NAME,
    },
  });

  const output = path.join(dist, route.replace(/^\//, ""), "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, html);
}

function lastCommitDate(paths: string[]): string | undefined {
  try {
    const date = execFileSync(
      "git",
      ["log", "-1", "--format=%cs", "--", ...paths],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;
  } catch {
    return undefined;
  }
}

const homeLastmod = lastCommitDate(["src/data", "src/pages/home"]);
const projectsLastmod = lastCommitDate([
  "src/data/projectinfo.ts",
  "src/data/projects.ts",
]);
const sitemapUrls = [
  { url: `${SITE_URL}/`, lastmod: homeLastmod },
  ...PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastmod: projectsLastmod,
  })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(({ url, lastmod }) => `  <url><loc>${escapeHtml(url)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`;
await writeFile(path.join(dist, "sitemap.xml"), sitemap);

const robotsPath = path.join(dist, "robots.txt");
const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
await writeFile(robotsPath, robots);

console.log(`Prerendered ${PROJECTS.length} project pages using ${SITE_URL}`);
