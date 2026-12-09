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
- **SEO & Accessibility:** Semantic landmarks, skip-to-content links, active section tracking, JSON-LD `Person` schema, prerendered project metadata, `robots.txt`, and a generated `sitemap.xml`.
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
pnpm serve      # Preview production build locally
pnpm check:text # Verify visible copy against project data (requires a running preview)
```

For the combined check, start `pnpm serve` in one terminal after a build, then run `pnpm check` in another. Set `BASE_URL` if the preview uses a different address. The `check` script rebuilds `dist/` before running text parity.

The dev and preview servers bind to localhost by default. To expose them to a trusted hosted development environment, set `EXPOSE_DEV=1` before `pnpm dev` or `pnpm serve` (PowerShell: `$env:EXPOSE_DEV="1"; pnpm dev`).

GitHub Actions runs install, typecheck, project-data validation, and production build checks on pushes and pull requests to `main`.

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
  robots.txt
  sitemap.xml           # generated from project data during the build
src/
  components/
    layout/              # Navbar, Footer
    three/               # Stage, FlyingRobot, BackgroundField, MorphingField
    ui/                  # Button, CommandPalette, Reveal, ScrollProgress, Section
  data/                  # Typed content; projectinfo.ts owns project case-study details
  lib/                   # 3D tier/model helpers, scrollState, stageState, utils
  pages/                 # Portfolio, ProjectCaseStudy, NotFound
    home/                # HomeContent and focused section components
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
6. `pnpm build` prerenders each project route and regenerates `dist/sitemap.xml` from the project data.

## Swapping the 3D Robot Model

Replace `public/ai_robot.glb` or update the `ROBOT_MODEL_URL` constant in `src/lib/3d.ts` (for example, to `"/robot.glb"`). To turn off 3D effects as a visitor, use the **3D** toggle button in the footer or **Toggle 3D effects** in the `⌘K` command palette.

---

## Deployment

Deployed on Vercel. The build prerenders project pages for crawlers and generates `dist/sitemap.xml`; `vercel.json` retains the SPA fallback for client-side routes and unknown paths:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Set `VITE_FORMSPREE_ENDPOINT` and, if using a custom origin, `VITE_SITE_URL` in Vercel Environment Variables. Vercel Web Analytics is mounted in the app; dashboard configuration is separate.

---

## License

MIT
