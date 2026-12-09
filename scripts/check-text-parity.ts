import { chromium } from "playwright";
import { PROJECTS } from "../src/data/projects.ts";
import { PROJECT_INFO } from "../src/data/projectinfo.ts";
import { EXPERIENCES } from "../src/data/experience.ts";
import { EDUCATION } from "../src/data/education.ts";
import { HACKATHONS } from "../src/data/hackathons.ts";
import { AWARDS, CERTIFICATES } from "../src/data/certificates.ts";
import { SKILL_GROUPS } from "../src/data/skills.ts";
import { cleanUserText } from "../src/lib/text.ts";

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    const cleaned = cleanUserText(value);
    if (cleaned.length >= 3) out.push(cleaned);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectStrings(item, out));
  } else if (value && typeof value === "object") {
    Object.entries(value).forEach(([key, item]) => {
      if (
        ![
          "icon",
          "slug",
          "link",
          "src",
          "diagram",
          "media",
          "cover",
          "gallery",
          "verifyUrl",
          "github",
          "live",
          "demoVideo",
          "paper",
          "gesture",
        ].includes(key)
      ) {
        collectStrings(item, out);
      }
    });
  }
  return out;
}

const sourceStrings = collectStrings({
  projects: PROJECTS,
  projectInfo: PROJECT_INFO,
  experiences: EXPERIENCES,
  education: EDUCATION,
  hackathons: HACKATHONS,
  certificates: CERTIFICATES,
  awards: AWARDS,
  skills: SKILL_GROUPS,
});

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:5173";

try {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
  });
  await page.goto(`${baseUrl}/?view=plain`, { waitUntil: "networkidle" });
  const bodyText = await page.locator("body").innerText();
  await browser.close();

  const normalizedBody = bodyText.toLocaleLowerCase();
  const missing = [...new Set(sourceStrings)].filter(
    (text) => !normalizedBody.includes(text.toLocaleLowerCase()),
  );
  if (missing.length > 0) {
    console.error("Text parity failed:");
    missing.slice(0, 40).forEach((text) => console.error(`  - ${text}`));
    process.exit(1);
  }
  if (/TODO\(pratheeksha\)|TODO:/i.test(bodyText)) {
    console.error("Text parity failed: TODO text is visible.");
    process.exit(1);
  }
  console.log(
    `Verified text parity for ${sourceStrings.length} source strings in Plain view.`,
  );
} catch (error) {
  console.error("Text parity check could not run.");
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
