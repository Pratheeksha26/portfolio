# Pratheeksha — Portfolio

Personal portfolio for Pratheeksha, an AI/ML engineer based in Mangalore, India. Built with React, TypeScript, Tailwind CSS v4, and Three.js.

**Live site:** https://pratheekshaportfolio.vercel.app/

---

## Tech Stack

- **Core:** React 19, TypeScript 5.9, Vite 6, Wouter
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/vite`), self-hosted Geist, Geist Mono, and Instrument Serif (`@fontsource*`)
- **Motion & 3D:** Framer Motion, Lenis smooth scroll, React Three Fiber + Drei + Three.js (lazy-loaded on desktop)
- **UI & Utilities:** Radix UI primitives, `cmdk` command palette, `sonner` toasts, Lucide & Simple Icons, Vercel Analytics

---

## Features

- **Command Palette (`⌘K` / `Ctrl+K`):** Jump to any section, search project overviews, open case studies, copy email, toggle 3D effects, or run "Fly robot home".
- **Interactive 3D portfolio:** A lazy-loaded WebGL `<Canvas>` (`frameloop="demand"`) docks the robot alongside scroll chapters, with wave and spin controls, a reactive point field, and a 3D skills constellation.
- **Graphics Tiers & Accessibility:** Automatically selects `full`, `lite`, or `off` (`useGraphicsTier`) based on device capability and `prefers-reduced-motion`, pauses when the tab is hidden or idle > 1.5s, and provides persistent 3D and Plain view / Reduce motion controls in the footer and command palette.
- **Rich Case Study Pages (`/projects/:slug`):** Powered by `src/data/projectinfo.ts` with sticky scroll-spy outline, overview, features, architecture, challenges, stack with rationale, metrics, gallery lightbox, and next/previous project navigation.
- **Contact Form:** Optional Formspree integration gated by `VITE_FORMSPREE_ENDPOINT`, with client-side validation and spam honeypot.
- **SEO & Accessibility:** Semantic landmarks, skip-to-content links, active section tracking, JSON-LD `Person` schema, and prerendered project metadata. The build generates `robots.txt` and `sitemap.xml`; sitemap `lastmod` values come from Git data commits and are omitted when that history is unavailable.
- **Scroll-led portfolio:** A full-page portfolio with an animated project reel, motion-led cards, scroll HUD, and a particle field that morphs between chapter forms. Add `?view=plain` to the URL to disable the 3D stage and expand project details.

---

## Local Setup

Prerequisites: Node.js 20 (Node.js 18+) and pnpm 10. The `.nvmrc` file selects Node.js 20.

```bash
pnpm install
pnpm dev
```

Available scripts:

```bash
pnpm dev        # Start local dev server (http://localhost:5173)
pnpm typecheck  # Run TypeScript compiler checks
pnpm check:projects # Validate src/data/projectinfo.ts against projects & public/
pnpm build      # Build production bundle to dist/
pnpm check:bundle # Check entry size and keep 3D code out of shared vendor chunks
pnpm serve      # Preview production build locally
pnpm check:text # Verify visible copy against project data (requires a built preview and Chromium)
pnpm check      # Run typecheck, project checks, build, bundle guard, and text parity
```

Install Playwright's Chromium browser before running `pnpm check:text` directly:

```bash
pnpm exec playwright install chromium
```

`pnpm check` rebuilds `dist/`, starts a temporary preview on an available local port, runs text parity, and shuts the preview down. To run `pnpm check:text` by itself, build first and serve the production output with `pnpm serve`; set `BASE_URL` if the preview uses a different address. GitHub Actions installs Chromium with its system dependencies and runs the same text-parity check against a preview server.

For a standalone preview on the CI check's explicit address, use `pnpm serve --host 127.0.0.1 --port 4173` (without an extra `--` before the flags).

The dev and preview servers bind to localhost by default. To expose them to a trusted hosted development environment, set `EXPOSE_DEV=1` before `pnpm dev` or `pnpm serve` (PowerShell: `$env:EXPOSE_DEV="1"; pnpm dev`).

GitHub Actions runs install, typecheck, project-data validation, production build and bundle checks, and text parity on pushes and pull requests to `main`.

## Screenshots

Screenshots have not been added yet.

---

## Environment Variables

Copy `.env.example` to `.env` if you want to enable the contact form locally:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
VITE_SITE_URL=https://pratheekshaportfolio.vercel.app
```

If `VITE_FORMSPREE_ENDPOINT` is not set, the contact form stays hidden and direct email/social links remain visible.
`VITE_SITE_URL` optionally overrides the canonical origin used for metadata, prerendering, and sitemap generation.

---

## Folder Structure

```text
public/
  ai_robot.glb           # Draco-compressed 3D model
  favicon.png / -32.png  # App icons
  apple-touch-icon.png
  opengraph.jpg
src/
  components/
    layout/              # Navbar, Footer
    ui/                  # CommandPalette context and lazy-loaded dialog
    three/               # Stage, FlyingRobot, BackgroundField, MorphingField
    ScrollRestoration.tsx
  data/                  # Typed content; projectinfo.ts owns project case-study details
  lib/                   # 3D tier/model helpers, scrollState, stageState, utils
  pages/                 # Portfolio, ProjectCaseStudy, NotFound
    home/                # HomeContent, deferred sections and focused components
scripts/
  check.ts               # Runs all checks with a temporary preview server
  prerender.ts           # Generates project pages, robots.txt and sitemap.xml
dist/                    # Build output; includes generated SEO files and project routes
  App.tsx
  index.css              # Theme tokens & typography scale
  main.tsx
vercel.json              # SPA fallback rewrites for /projects/:slug
```

---

## Adding or Updating a Project

1. Add or update card metadata in `src/data/projects.ts` (see `PROJECTINFO_GUIDE.md`).
2. Add detailed case-study fields (overview, features, architecture, challenges, decisions, metrics, gallery, timeline, learnings, nextSteps), links, and cover media in `src/data/projectinfo.ts` keyed by `slug`. This file is the source of truth for detailed content, links, and covers.
3. Add screenshots/videos under `public/projects/` or `public/demos/`, and architecture diagrams under `public/diagrams/<slug>.svg`.
4. The home-page work reel and project grid use the card metadata; `featured` controls project emphasis.
5. Run `pnpm check:projects` to validate slugs, URLs, alt text, and `public/` file paths.
6. `pnpm build` prerenders each project route and generates `dist/robots.txt` and `dist/sitemap.xml` from the project data and configured `SITE_URL`. Sitemap `lastmod` is derived from the last Git commit that touched the source data; it is omitted when Git history is unavailable.

## Swapping the 3D Robot Model

Replace `public/ai_robot.glb` or update the `ROBOT_MODEL_URL` constant in `src/lib/3d.ts` (for example, to `"/robot.glb"`). To turn off 3D effects as a visitor, use the **3D** toggle button in the footer or **Toggle 3D effects** in the `⌘K` command palette.

---

## Deployment

Deployed on Vercel. The build prerenders project pages for crawlers and generates `dist/robots.txt` and `dist/sitemap.xml`; sitemap `lastmod` values come from Git commit dates rather than the build date. `vercel.json` retains the SPA fallback for client-side routes and unknown paths:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Set `VITE_FORMSPREE_ENDPOINT` and, if using a custom origin, `VITE_SITE_URL` in Vercel Environment Variables. Vercel Web Analytics is mounted in the app; dashboard configuration is separate.

## Owner checklist

- Enable Vercel Web Analytics in the project dashboard; `<Analytics />` is already mounted in `src/App.tsx`.
- Add real screenshots or GIFs for the SVG-cover projects `sentiment-analysis` and `movie-recommendation-system`.
- Decide whether to use a custom domain. If so, set `VITE_SITE_URL` in Vercel and redeploy.

---

## License

MIT
