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
- **Graphics Tiers & Accessibility:** Automatically selects `full`, `lite`, or `off` (`useGraphicsTier`) based on device capability and `prefers-reduced-motion`, pauses when the tab is hidden or idle > 1.5s, and provides a persistent "Toggle 3D effects" control in the footer and command palette.
- **Rich Case Study Pages (`/projects/:slug`):** Powered by `src/data/projectinfo.ts` with sticky scroll-spy outline, overview, features, architecture, challenges, stack with rationale, metrics, gallery lightbox, and next/previous project navigation.
- **Contact Form:** Optional Formspree integration gated by `VITE_FORMSPREE_ENDPOINT`, with client-side validation and spam honeypot.
- **SEO & Accessibility:** Semantic landmarks, skip-to-content links, active section tracking, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.
- **Scroll-led story:** A full-page portfolio with an animated project reel, motion-led cards, scroll HUD, and a particle field that morphs between chapter forms. Detailed project information remains available on each case-study page and in the `?view=plain` content fallback.

---

## Local Setup

Prerequisites: Node.js 18+ and `pnpm`.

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
```

---

## Environment Variables

Copy `.env.example` to `.env` if you want to enable the contact form locally:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

If `VITE_FORMSPREE_ENDPOINT` is not set, the contact form stays hidden and direct email/social links remain visible.

---

## Folder Structure

```text
public/
  ai_robot.glb           # Draco-compressed 3D model
  favicon.png / -32.png  # App icons
  apple-touch-icon.png
  opengraph.jpg
  robots.txt
  sitemap.xml
src/
  components/
  film/                 # Film-stage components retained for future experiments
    layout/              # Navbar, Footer
    ui/                  # Button, CommandPalette, Reveal, ScrollProgress, Section, Radix primitives
  three/               # Stage, FlyingRobot, BackgroundField, MorphingField, SkillsConstellation
  data/                  # Typed content arrays (projects, projectinfo, robotBeats, experience, education, skills, hackathons, certificates)
  lib/                   # 3D tier/model helpers, scrollState, stageState, utils
  pages/                 # Portfolio, ProjectCaseStudy, NotFound
  story/                 # Main scrolling portfolio content
  App.tsx
  index.css              # Theme tokens & typography scale
  main.tsx
vercel.json              # SPA fallback rewrites for /projects/:slug
```

---

## Adding or Updating a Project

1. Edit `src/data/projects.ts` and add or update a `Project` entry in `PROJECTS`.
2. Add detailed case-study fields (overview, features, architecture, challenges, decisions, metrics, gallery, timeline, learnings, nextSteps) in `src/data/projectinfo.ts` keyed by `slug` (see `PROJECTINFO_GUIDE.md`).
3. Add screenshots/videos under `public/projects/` or `public/demos/`, and architecture diagrams under `public/diagrams/<slug>.svg`.
4. Add or update `media.cover` in `src/data/projects.ts`; all projects appear in the home-page work reel and project grid. The `featured` flag remains for the retained film-stage experiment.
5. Run `pnpm check:projects` to validate slugs, URLs, alt text, and `public/` file paths.
6. Add any new `/projects/<slug>` URL to `public/sitemap.xml`.

## Swapping the 3D Robot Model

Replace `public/ai_robot.glb` or update the `ROBOT_MODEL_URL` constant in `src/lib/3d.ts` (for example, to `"/robot.glb"`). To turn off 3D effects as a visitor, use the **3D** toggle button in the footer or **Toggle 3D effects** in the `⌘K` command palette.

---

## Deployment

Deployed on Vercel. `vercel.json` includes the rewrite rule required for client-side `/projects/:slug` routes:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Set `VITE_FORMSPREE_ENDPOINT` in Vercel Environment Variables and enable Vercel Web Analytics in the project dashboard.

---

## License

MIT
