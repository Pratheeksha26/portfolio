# Project Info Guide

`src/data/projectinfo.ts` is the source of truth for project content. `src/data/projects.ts` contains card metadata only (slug, title, summary, year, role, category, status, featured, and tags), plus fallback links/media for compatibility. `getProjectDetails(slug)` overlays project info on those fallback fields.

## How it works

1. Card metadata lives in `src/data/projects.ts`.
2. Project content, canonical links, cover images, and case-study fields live in `src/data/projectinfo.ts`, keyed by `slug`.
3. `getProjectDetails(slug)` merges both, with `projectinfo.ts` overriding matching fields.
4. Any section with missing data is automatically hidden in production (and shows a subtle dashed hint in `pnpm dev`).

## Schema

```ts
export interface ProjectInfo {
  slug: string; // must match a slug in src/data/projects.ts
  tagline?: string;
  overview?: string;
  role?: string;
  team?: string;
  duration?: string;
  year?: string;
  features?: { title: string; detail?: string }[];
  challenges?: { problem: string; solution: string }[];
  decisions?: { decision: string; why: string }[];
  architecture?: { description?: string; diagram?: string }; // path under public/
  stack?: { name: string; why?: string }[];
  metrics?: { label: string; value: string; note?: string }[];
  gallery?: { src: string; alt: string; caption?: string }[]; // path under public/
  links?: {
    github?: string;
    live?: string;
    demoVideo?: string;
    paper?: string;
    other?: { label: string; url: string }[];
  };
  timeline?: { date: string; milestone: string }[];
  learnings?: string[];
  nextSteps?: string[];
  media?: { cover?: string };
}
```

## Markdown alternative

If you prefer writing updates in Markdown (like `Project.md`), use an `## <slug>` heading per project with bullet lists (`- **Tagline:** ...`, `- **Overview:** ...`, `### Features`, etc.) and ask your agent to parse it into `src/data/projectinfo.ts`.

## Validation

Run `pnpm check:projects` to verify:

- Every `slug` in `projectinfo.ts` exists in `projects.ts`
- Every project in `projects.ts` has a `projectinfo.ts` entry
- Neither project data file contains TODO strings
- All `gallery` images have non-empty `alt` text
- All local `gallery` and `architecture.diagram` paths exist under `public/`
- No empty strings or malformed URLs
