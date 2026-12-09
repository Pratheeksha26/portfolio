const configuredSiteUrl =
  import.meta.env?.VITE_SITE_URL ??
  (typeof process === "undefined" ? undefined : process.env.VITE_SITE_URL);

export const SITE_URL = (
  configuredSiteUrl ?? "https://pratheekshaportfolio.vercel.app"
)
  .trim()
  .replace(/\/+$/, "");

export const SITE_NAME = "Pratheeksha";
export const SITE_TITLE = `${SITE_NAME} — AI/ML Engineer`;
export const SITE_ROLE = "AI/ML Engineer";
export const SITE_DESCRIPTION =
  "AI/ML engineer in Mangalore building LLM applications, multi-modal RAG pipelines, and full-stack software with Python, React, and PyTorch.";
export const SITE_IMAGE = "/opengraph.jpg";
export const SITE_EMAIL = "pratheeksha2606@gmail.com";

export const SITE_LINKS = {
  github: "https://github.com/Pratheeksha26",
  linkedin: "https://www.linkedin.com/in/pratheeksha-89b02b259",
  resume: "/resume.pdf",
} as const;

export function getMetaDescription(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 160) return normalized;
  return `${normalized.slice(0, 157).trimEnd()}...`;
}

export function getSocialImageUrl(cover?: string): string {
  const image = cover && /\.(?:jpe?g|png)$/i.test(cover) ? cover : SITE_IMAGE;
  return new URL(image, `${SITE_URL}/`).href;
}
