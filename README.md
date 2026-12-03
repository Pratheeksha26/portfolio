# Pratheeksha — Portfolio

Personal portfolio for Pratheeksha, an AI/ML engineer based in Mangalore, India. Built with React, TypeScript, Tailwind CSS v4, and Three.js.

**Live site:** https://pratheekshaportfolio.vercel.app/

> `TODO(pratheeksha)`: Add a preview screenshot (`docs/preview.png`) once final media is added.

---

## Tech Stack

- **Core:** React 19, TypeScript 5.9, Vite 6, Wouter
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/vite`), self-hosted Geist, Geist Mono, and Instrument Serif (`@fontsource*`)
- **Motion & 3D:** Framer Motion, Lenis smooth scroll, React Three Fiber + Drei + Three.js (lazy-loaded on desktop)
- **UI & Utilities:** Radix UI primitives, `cmdk` command palette, `sonner` toasts, Lucide & Simple Icons, Vercel Analytics

---

## Features

- **Command Palette (`⌘K` / `Ctrl+K`):** Jump to any section, open project case studies, copy email, or open GitHub/LinkedIn/Resume.
- **Lazy-Loaded 3D Hero Accent:** Cursor-tracking Draco-compressed GLB model loaded only on desktop (`>= 1024px`) with `prefers-reduced-motion` and off-screen `IntersectionObserver` pausing.
- **Case Study Pages (`/projects/:slug`):** Dedicated routes with problem, approach, architecture diagram slots, stack, results, and learnings.
- **Contact Form:** Optional Formspree integration gated by `VITE_FORMSPREE_ENDPOINT`, with client-side validation and spam honeypot.
- **SEO & Accessibility:** Semantic landmarks, skip-to-content links, active section tracking, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.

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
    layout/              # Navbar, Footer
    sections/            # Hero, About, Projects, Experience, Skills, Education, Hackathons, Certificates, Contact
    ui/                  # Button, CommandPalette, Reveal, Robot3D, ScrollProgress, Section, Radix primitives
  data/                  # Typed content arrays (projects, experience, education, skills, hackathons, certificates)
  pages/                 # Portfolio, ProjectCaseStudy, NotFound
  App.tsx
  index.css              # Theme tokens & typography scale
  main.tsx
vercel.json              # SPA fallback rewrites for /projects/:slug
```

---

## Adding a Project

Edit `src/data/projects.ts` and add a new `Project` entry to `PROJECTS`.

- Set `featured: true` to highlight it with cover media in the top section, or `featured: false` for the compact list.
- Add screenshots/videos under `public/projects/` or `public/demos/`, and architecture diagrams under `public/diagrams/<slug>.svg`.
- Add the new `/projects/<slug>` URL to `public/sitemap.xml`.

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
