import fs from "node:fs";
import path from "node:path";
import { PROJECT_INFO } from "../src/data/projectinfo.ts";

const errors: string[] = [];
const publicDir = path.resolve(process.cwd(), "public");
const projectsSource = fs.readFileSync(
  path.resolve(process.cwd(), "src/data/projects.ts"),
  "utf8",
);
const projectInfoSource = fs.readFileSync(
  path.resolve(process.cwd(), "src/data/projectinfo.ts"),
  "utf8",
);
const knownSlugs = new Set(
  Array.from(projectsSource.matchAll(/slug:\s*"([^"]+)"/g)).map(
    (match) => match[1],
  ),
);

for (const slug of knownSlugs) {
  if (!PROJECT_INFO[slug]) {
    errors.push(`PROJECTS["${slug}"]: missing PROJECT_INFO entry`);
  }
}

for (const [file, source] of [
  ["src/data/projects.ts", projectsSource],
  ["src/data/projectinfo.ts", projectInfoSource],
] as const) {
  if (/TODO/i.test(source)) {
    errors.push(`${file}: TODO text is not allowed`);
  }
}

function checkNonEmptyString(val: unknown, label: string) {
  if (typeof val === "string" && val.trim().length === 0) {
    errors.push(`${label}: empty string is not allowed`);
  }
}

function checkUrl(val: unknown, label: string) {
  if (typeof val !== "string") return;
  checkNonEmptyString(val, label);
  try {
    const parsed = new URL(val);
    if (!["http:", "https:"].includes(parsed.protocol)) {
      errors.push(`${label}: URL must use http or https (${val})`);
    }
  } catch {
    errors.push(`${label}: malformed URL "${val}"`);
  }
}

function checkPublicFile(webPath: string, label: string) {
  checkNonEmptyString(webPath, label);
  if (!webPath.startsWith("/")) {
    errors.push(`${label}: public path must start with "/" (${webPath})`);
    return;
  }
  const diskPath = path.join(publicDir, webPath.slice(1));
  if (!fs.existsSync(diskPath)) {
    errors.push(`${label}: file does not exist under public/ (${webPath})`);
  }
}

for (const [key, info] of Object.entries(PROJECT_INFO)) {
  if (key !== info.slug) {
    errors.push(
      `PROJECT_INFO["${key}"]: key does not match info.slug "${info.slug}"`,
    );
  }
  if (!knownSlugs.has(info.slug)) {
    errors.push(
      `PROJECT_INFO["${key}"]: unknown slug "${info.slug}" (missing from PROJECTS)`,
    );
  }

  checkNonEmptyString(info.tagline, `${key}.tagline`);
  checkNonEmptyString(info.overview, `${key}.overview`);
  checkNonEmptyString(info.role, `${key}.role`);
  checkNonEmptyString(info.team, `${key}.team`);
  checkNonEmptyString(info.duration, `${key}.duration`);
  checkNonEmptyString(info.year, `${key}.year`);

  if (info.media?.cover) {
    checkPublicFile(info.media.cover, `${key}.media.cover`);
  }
  if (info.architecture?.diagram) {
    checkPublicFile(info.architecture.diagram, `${key}.architecture.diagram`);
  }
  checkNonEmptyString(
    info.architecture?.description,
    `${key}.architecture.description`,
  );

  info.gallery?.forEach((item, idx) => {
    if (!item.alt || item.alt.trim().length === 0) {
      errors.push(`${key}.gallery[${idx}]: missing alt text`);
    }
    checkPublicFile(item.src, `${key}.gallery[${idx}].src`);
    checkNonEmptyString(item.caption, `${key}.gallery[${idx}].caption`);
  });

  if (info.links) {
    if (info.links.github !== undefined)
      checkUrl(info.links.github, `${key}.links.github`);
    if (info.links.live !== undefined)
      checkUrl(info.links.live, `${key}.links.live`);
    if (info.links.demoVideo !== undefined)
      checkUrl(info.links.demoVideo, `${key}.links.demoVideo`);
    if (info.links.paper !== undefined)
      checkUrl(info.links.paper, `${key}.links.paper`);
    info.links.other?.forEach((other, idx) => {
      checkNonEmptyString(other.label, `${key}.links.other[${idx}].label`);
      checkUrl(other.url, `${key}.links.other[${idx}].url`);
    });
  }

  info.features?.forEach((f, idx) => {
    checkNonEmptyString(f.title, `${key}.features[${idx}].title`);
    checkNonEmptyString(f.detail, `${key}.features[${idx}].detail`);
  });
  info.challenges?.forEach((c, idx) => {
    checkNonEmptyString(c.problem, `${key}.challenges[${idx}].problem`);
    checkNonEmptyString(c.solution, `${key}.challenges[${idx}].solution`);
  });
  info.decisions?.forEach((d, idx) => {
    checkNonEmptyString(d.decision, `${key}.decisions[${idx}].decision`);
    checkNonEmptyString(d.why, `${key}.decisions[${idx}].why`);
  });
  info.stack?.forEach((s, idx) => {
    checkNonEmptyString(s.name, `${key}.stack[${idx}].name`);
    checkNonEmptyString(s.why, `${key}.stack[${idx}].why`);
  });
  info.metrics?.forEach((m, idx) => {
    checkNonEmptyString(m.label, `${key}.metrics[${idx}].label`);
    checkNonEmptyString(m.value, `${key}.metrics[${idx}].value`);
    checkNonEmptyString(m.note, `${key}.metrics[${idx}].note`);
  });
  info.learnings?.forEach((l, idx) =>
    checkNonEmptyString(l, `${key}.learnings[${idx}]`),
  );
  info.nextSteps?.forEach((n, idx) =>
    checkNonEmptyString(n, `${key}.nextSteps[${idx}]`),
  );
}

if (errors.length > 0) {
  console.error("ProjectInfo validation failed:");
  errors.forEach((err) => console.error(`  - ${err}`));
  process.exit(1);
}

console.log(
  `Verified ${Object.keys(PROJECT_INFO).length} projectinfo entries against ${knownSlugs.size} projects.`,
);
