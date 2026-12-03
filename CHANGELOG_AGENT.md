# Agent Upgrade Changelog

---

# V4 — Story Deck

## Foundation
- Created `story-deck` from `cinematic-v3`.
- Added GSAP 3.15.1 with ScrollTrigger for pinned runway, soft snap, Lenis synchronization, and lazy-loaded deck code.
- Added `src/story/slides.ts`, `deckState.ts`, `Deck.tsx`, and `PlainView.tsx`.
- Reordered the deck as Hero, About, Projects, Experience, Skills, Education, Hackathons, Certificates, and Contact.
- Added 8 transition primitives and a local 2D pixel-transition canvas for the Projects → Experience cut.
- Added a shared `cleanUserText` helper and guarded visible TODO strings.

## Assets
- Recompressed `public/ai_robot.glb` from 675.99 KB to 62.03 KB with Draco.
- Copied the Three.js Draco decoder assets locally under `public/draco/`.
- Added `DiagramCover` for the 4 projects without cover screenshots.
- Resume rendering is build-time gated by `public/resume.pdf`; profile imagery is gated by `public/profile.jpg`.

## Verification
- `pnpm typecheck`: passed.
- `pnpm check:projects`: passed.
- `pnpm build`: passed; GSAP deck code is lazy-loaded outside the initial home bundle.
- Browser and Lighthouse QA, text-parity execution, and OpenGraph regeneration remain in `TODO_FOR_OWNER.md`.

---

# V3 — Cinematic slide-driven portfolio (`cinematic-v3`)

## Changes
- Replaced the stacked home-page sections with a 1500vh scroll timeline and fixed sticky film stage.
- Added nine story chapters: Prologue, Origin, Toolkit, Proof, The Work, Under Pressure, Foundations, Recognition, and Next chapter.
- Added a pinned seven-project sequence with project navigation, cover placeholders, case-study links, and session-backed round-trip state.
- Added reusable scrubbed transition styles for zoom-through, pixel shatter/assemble, directional slides, circle wipes, diagonal wipes, zoom-out, and vertical slides.
- Added a single `useFilmProgress` scroll source that feeds `scrollState`, hash updates, chapter state, project state, robot position, and keyboard/jump navigation.
- Reworked `FlyingRobot` to follow chapter beats instead of DOM anchors and hide itself on small screens.
- Rewired Navbar and CommandPalette hash jumps to the film timeline.
- Added a timed, skippable opening sequence, chapter indicator, 3D toggle, reduce-motion toggle, and case-study entry reveal.
- Kept the existing case-study routes as normal scrolling pages.

## Verification
- `pnpm typecheck`: passed.
- `pnpm check:projects`: passed for 7 project entries.
- `pnpm build`: passed.
- Initial JS: 193.88 KB gzip, down from the 197.36 KB gzip baseline.
- 3D Stage: 262.57 KB gzip, essentially unchanged from the 262.46 KB gzip baseline.
- Browser/Lighthouse, touch-device, and cross-browser QA remain pending in `TODO_FOR_OWNER.md`.

Running log of decisions, changes, and verification results across upgrade phases on branch `redesign`.

---

## Phase 1 — Hygiene, bugs, and quick wins

### Changes
- Created branch `redesign` from `master`.
- Added `PORTFOLIO_UPGRADE_PROMPT.md` and `ai-robot/` to `.gitignore`; untracked `ai-robot/` from git (`git rm -r --cached ai-robot`) while keeping local source files intact for owner backup.
- Cleaned `package.json`:
  - Moved runtime dependencies (`react`, `react-dom`, `framer-motion`, `wouter`, `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`, `cmdk`, `sonner`, `react-icons`, `@radix-ui/react-dialog`, `@radix-ui/react-label`, `@radix-ui/react-separator`, `@radix-ui/react-tooltip`) to `dependencies`.
  - Moved `@types/three` to `devDependencies`.
  - Removed ~38 unused dependencies (unused Radix primitives, `@tanstack/react-query`, `recharts`, `react-day-picker`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-hook-form`, `@hookform/resolvers`, `zod`, `vaul`, `react-resizable-panels`, `next-themes`, `@tailwindcss/typography`, `@rollup/rollup-win32-x64-msvc`, `lightningcss-win32-x64-msvc`) and regenerated `pnpm-lock.yaml`.
  - Removed unused `QueryClientProvider` from `src/App.tsx`.
  - Added `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) so `import.meta.env` passes TypeScript strict checking.
- Deleted unused UI/hook files: `src/components/ui/skeleton.tsx`, `src/components/ui/toast.tsx`, `src/components/ui/toggle.tsx`, `src/hooks/use-toast.ts`, `src/hooks/use-mobile.tsx`.
- Removed unused public assets: `public/robot.glb` (3.77 MB), `public/robot.jpg`, `public/ai_robot.png`, `public/images/hero-bg.png`.
- Resized `public/favicon.png` (640x640 -> 512x512) and generated `public/favicon-32.png` (32x32) and `public/apple-touch-icon.png` (180x180).
- Compressed `public/ai_robot.glb` with `@gltf-transform/cli` (`--compress draco --texture-compress webp --texture-size 512`): 675.99 KB -> 62.03 KB.
- Rendered `<Navbar />` in `src/pages/Portfolio.tsx`, removed dead `useEffect`, commented dark-mode code, and duplicate fixed background div.
- Fixed `Navbar.tsx` for dark theme (`bg-background/80 backdrop-blur-md`, dark-theme badge, links to About/Projects/Experience/Skills/Contact + Resume button).
- Removed Google Fonts `@import` from `src/index.css` and Inter `<link>` from `index.html`.
- Updated `index.html`: removed `maximum-scale=1`, added `<meta name="theme-color" content="#05070d">`.

### Decisions
- Kept `cmdk`, `sonner`, and `react-icons` in `dependencies` as they are explicitly used in Phases 7, 9, and 10.
- Kept `dialog.tsx`, `sheet.tsx`, `input.tsx`, `label.tsx`, `textarea.tsx`, `separator.tsx`, `tooltip.tsx` in `src/components/ui/` as they are used now or in Phases 9–10.
- Used `git rm -r --cached ai-robot` + `.gitignore` so source `.rar`/`.fbx` files are removed from git history/tracking without deleting the owner's local copy.

### Verification
- `pnpm typecheck`: passed (0 errors).
- `pnpm build`: passed (`dist/assets/index-BfcVYMjV.js`: `1,493.59 kB`, gzip `431.24 kB`; `dist/assets/index-DIcDgiGc.css`: `53.88 kB`, gzip `9.27 kB`).
- Visual check of Draco-compressed `ai_robot.glb` via browser subagent could not run because Chrome remote debugging (`DevToolsActivePort`) was unavailable; added verification item to `TODO_FOR_OWNER.md`.

---

## Phase 2 — Performance of the 3D + background layer

### Changes
- Removed `src/components/ui/NeuralBackground.tsx` (continuous particle canvas) and replaced it with a lightweight static CSS radial + subtle grid background in `src/index.css`.
- Removed `src/components/ui/ScrollingRobot.tsx` (full-page fixed wandering scroll rig) and rebuilt `src/components/ui/Robot3D.tsx` to live in the Hero right column.
- Lazy-loaded `Robot3D` via `React.lazy` + `Suspense` inside `src/components/sections/Hero.tsx`, gated on `(min-width: 1024px)` and `!prefers-reduced-motion`, fading/scaling gently on scroll.
- Configured `<Canvas dpr={[1, 1.5]} frameloop={isVisible ? "always" : "never"}>` with an `IntersectionObserver` so WebGL pauses when scrolled out of view.
- Added smooth cursor-tracking head/body lerp on fine-pointer desktop devices (`(pointer: fine)`), replaced remote `<Environment preset="night" />` fetch with local hemisphere/directional/point lighting, and preloaded `/ai_robot.glb` via `useGLTF.preload`.

### Verification & Bundle Sizes
- `pnpm typecheck`: passed.
- `pnpm build`:
  - `dist/assets/index-Cv2W8Wdb.js`: `446.11 kB` | gzip `141.20 kB` (target < 200 KB gzip met; down from 431.24 kB gzip).
  - `dist/assets/Robot3D-EiMBaZeC.js` (lazy chunk): `978.47 kB` | gzip `266.33 kB`.
  - `dist/assets/index-Bo57JsAc.css`: `53.82 kB` | gzip `9.21 kB`.

---

## Phase 3 — Design system (typography, colour, spacing)

### Changes
- Installed and imported self-hosted fonts in `src/main.tsx`: `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource/instrument-serif` (`400.css` + `400-italic.css`).
- Updated `@theme inline` and `:root` tokens in `src/index.css`:
  - `--font-sans` -> Geist Variable, `--font-mono` -> Geist Mono Variable, `--font-serif` -> Instrument Serif, `--font-display` aliased to `--font-sans`.
  - Refined `--primary` cyan (`188 86% 53%`) and `--muted-foreground` (`215 20% 70%`, >= 4.5:1 contrast against `--background` and `--card`).
  - Added `.surface`, `.type-display`, `.type-h2`, `.type-h3`, `.type-body`, `.type-small`, and `.type-eyebrow` utilities, plus `:focus-visible` ring and `@media (prefers-reduced-motion: reduce)` CSS fallback.
- Unified button shape language to `rounded-full` in `src/components/ui/Button.tsx` using theme tokens.
- Reworked `src/components/ui/Section.tsx` to `max-w-6xl`, `py-24 md:py-32`, left-aligned `eyebrow` + `type-h2` + `subtitle` with `aria-labelledby` and `useReducedMotion()`.

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-DUS5xqJD.js`: `445.38 kB` / `141.09 kB` gzip, `index-CVxlC_oJ.css`: `59.00 kB` / `9.92 kB` gzip).
- Note: Visual spot-check via headless Chrome could not run due to `DevToolsActivePort` unavailability; responsive layout constraints (`clamp`, `max-w-6xl`, `px-4 sm:px-6`) verified in code.

---

## Phase 4 — Hero

### Changes
- Rebuilt `src/components/sections/Hero.tsx` using the clean copy template and design tokens:
  - Eyebrow: `AI / ML engineer · Mangalore, India`
  - Display `<h1>`: `Pratheeksha`
  - One-line subhead with subtle `Instrument Serif` italic rotating phrase (`LLM apps` / `RAG pipelines` / `ML models`) and reduced-motion static fallback (`LLM apps & ML systems`).
  - Quiet availability line with single status dot and `TODO(pratheeksha)` comment to confirm target availability dates.
  - Primary CTA (`View projects`), secondary CTA (`Resume` -> `/resume.pdf`), and accessible icon links (GitHub, LinkedIn, Email).
  - Removed fake terminal box (`stack.py`), Architecture/Expertise boxes, "Neural Engine Active" badge, and decorative laser line.
  - Added subtle scroll cue at bottom and staggered fade-up entrance (<= 600ms total).

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-COksbdnY.js`: `444.13 kB` / `141.09 kB` gzip, `index-D2zrNe5s.css`: `55.35 kB` / `9.50 kB` gzip).

---

## Phase 5 — About, Experience, and Education

### Changes
- Rewrote `src/components/sections/About.tsx` into a 3–4 sentence plain first-person summary alongside a 2x2 bento grid (Current focus, Location, Experience, Daily tools). Removed buzzwords and decorative bracket/version labels.
- Extracted experience and education records into `src/data/experience.ts` and `src/data/education.ts` while preserving all underlying dates, institutions, companies, and facts.
- Rebuilt `src/components/sections/Experience.tsx` and `src/components/sections/Education.tsx` as clean left-lined vertical timelines using `.surface` cards and theme tokens.
- Reordered sections in `src/pages/Portfolio.tsx` (`Hero -> About -> Projects -> Experience -> Skills -> Education -> Hackathons -> Certificates`) so project proof comes immediately after About.

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-kSTerHgE.js`: `439.97 kB` / `140.18 kB` gzip, `index-0rDHIXGR.css`: `54.41 kB` / `9.41 kB` gzip).

---

## Phase 6 — Projects

### Changes
- Created `src/data/projects.ts` with typed `Project` model and migrated all 7 projects (`CareerGuide AI`, `Multi-Modal RAG System`, `Phoenix Aesthetics`, `Sentiment Analysis of Reviews`, `Movie Recommendation System`, `Tailor Service`, `Grievance Tracker`) preserving real GitHub/live URLs and tech stacks.
- Rewrote project summaries to 1–2 plain, specific sentences; removed vague metric chips (`Zero-Bias Filter`, `93% Relevance S-Score` moved to case study with `TODO(pratheeksha)` confirmation notes).
- Rebuilt `src/components/sections/Projects.tsx`:
  - 3 featured project cards (`CareerGuide AI`, `Multi-Modal RAG System`, `Phoenix Aesthetics`) with media slot (`video` -> `img` -> clean TODO placeholder frame) and View case study / Live / Code links.
  - Compact rows for the remaining 4 projects.
  - Lightweight category filter pills (`All`, `AI/ML`, `Full-Stack`, `Mobile`).
- Created `src/pages/ProjectCaseStudy.tsx` (`/projects/:slug` route in `src/App.tsx`) with Problem -> Approach -> Architecture -> Stack -> Result -> What I learned sections and architecture diagram placeholder/image support.
- Added `vercel.json` with SPA rewrite rule (`/(.*) -> /index.html`) and updated `Navbar.tsx` hash navigation from sub-routes.

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-DIVLZPi5.js`: `454.88 kB` / `143.68 kB` gzip, `index-joHYtnTl.css`: `55.94 kB` / `9.68 kB` gzip).

---

## Phase 7 — Skills

### Changes
- Created `src/data/skills.ts` grouping skills honestly into 5 categories: `Languages`, `ML / AI`, `Data`, `Web / Backend`, and `Tools`.
- Rebuilt `src/components/sections/Skills.tsx` using `react-icons/si` brand icons, clean pills, and direct links to matching project case studies where applicable.
- Removed "Expert-level" copy, percentage bars, and decorative brackets.
- Fixed literal HTML entities (`&amp;` / `&apos;`) in `Skills.tsx` and `Experience.tsx` string title props.

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-CYkzOY7S.js`: `484.96 kB` / `157.44 kB` gzip, `index-DVWiNOkL.css`: `55.67 kB` / `9.66 kB` gzip).

---

## Phase 8 — Hackathons & Certificates

### Changes
- Extracted hackathon entries into `src/data/hackathons.ts` and certificates/awards into `src/data/certificates.ts`, preserving all repositories, issuers, dates, scores, and distinctions.
- Rebuilt `src/components/sections/Hackathons.tsx` and `src/components/sections/Certificates.tsx` with `.surface` cards, plain language, and theme tokens.
- Removed decorative monospace tags (`COMPETITION_LOG_*`, `[VERIFIED_CREDENTIAL]`, `VERIFY_HASH`, `ISSUED_DATE`) and flagged the truncated IBM Credly URL + hackathon years in `TODO_FOR_OWNER.md`.

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-CYY1VVPQ.js`: `478.71 kB` / `155.93 kB` gzip, `index-GHLEoMZs.css`: `54.38 kB` / `9.45 kB` gzip).

---

## Phase 9 — Navigation & interactions

### Changes
- Installed `lenis` (`1.3.30`) and wrapped `src/App.tsx` with `<ReactLenis root>` inside a `prefers-reduced-motion`-aware `<SmoothScroll>` wrapper.
- Updated `tsconfig.json` `moduleResolution` from `"Node"` to `"bundler"` so `lenis/react` package exports resolve cleanly in TypeScript.
- Upgraded `src/components/layout/Navbar.tsx`:
  - Transparent at top -> `bg-background/70 backdrop-blur-md` after 20px scroll.
  - Active-section highlighting via `IntersectionObserver`.
  - Accessible mobile navigation drawer via Radix `Sheet` (focus trap, closes on link click, pauses Lenis while open).
  - Desktop `⌘K` search button opening the Command Palette.
- Created `src/components/ui/ScrollProgress.tsx` (2px top accent bar driven by `useScroll()`, disabled under reduced motion).
- Created `src/components/ui/CommandPalette.tsx` (`Cmd/Ctrl + K` via `cmdk` + Radix `Dialog`) with section jumps, project case-study navigation, GitHub/LinkedIn, Resume, and Copy Email (`sonner` toast).
- Created shared `src/components/ui/Reveal.tsx` (`y: 16 -> 0`, 450ms, `once: true`, reduced-motion safe) and standardized section reveal animations across all sections.

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-ae4JBklk.js`: `588.36 kB` / `188.44 kB` gzip, `index-BxhiqifN.css`: `55.56 kB` / `9.65 kB` gzip).

---

## Phase 10 — Contact & Footer

### Changes
- Created `src/components/sections/Contact.tsx` (`#contact`) with primary `mailto:` CTA, one-click copy-email button (`sonner` feedback), GitHub/LinkedIn links, and a Formspree contact form (`name`, `email`, `message`, honeypot `_gotcha`, plain TS validation) gated on `import.meta.env.VITE_FORMSPREE_ENDPOINT`.
- Added `.env.example` documenting `VITE_FORMSPREE_ENDPOINT=`.
- Rebuilt `src/components/layout/Footer.tsx` to a minimal bar (name, year, "Built with React, Tailwind, and three.js", GitHub/LinkedIn/Email icon links) and removed decorative tags.
- Rendered `<Contact />` in `src/pages/Portfolio.tsx` with `id="main-content"` on `<main>`.

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-D5vlyba8.js`: `588.45 kB` / `188.40 kB` gzip, `index-CLPyEVtI.css`: `50.57 kB` / `8.93 kB` gzip).

---

## Phase 11 — SEO, social, and accessibility

### Changes
- Updated `index.html` with descriptive title (`Pratheeksha — AI/ML Engineer`), meta description (137 chars), canonical URL, Open Graph tags, Twitter card tags, favicon/apple-touch-icon links, and JSON-LD `Person` structured data.
- Added `public/robots.txt` and `public/sitemap.xml` covering `/` and all 7 `/projects/:slug` routes.
- Added skip-to-content links (`#main-content`) to `Portfolio.tsx`, `ProjectCaseStudy.tsx`, and `not-found.tsx`, plus dynamic `document.title` updates per case study.
- Restyled `src/pages/not-found.tsx` to match the design system with `<Navbar />`, `<Footer />`, and `.surface` layout.

### Verification
- `pnpm typecheck`: passed.
- `pnpm build`: passed (`index-Da3NuFP_.js`: `589.53 kB` / `188.54 kB` gzip, `index-BAFCN7jv.css`: `51.35 kB` / `9.08 kB` gzip).

---

## Phase 12 — Analytics, README, final QA

### Changes
- Installed `@vercel/analytics` (`2.0.1`) and rendered `<Analytics />` from `@vercel/analytics/react` in `src/App.tsx`.
- Lazy-loaded `/projects/:slug` (`ProjectCaseStudy`) and `NotFound` routes in `src/App.tsx` via `React.lazy` + `Suspense`.
- Rewrote `README.md` with live URL, tech stack, features, local setup, environment variables, folder structure, how to add projects, and Vercel deployment instructions.

### Final QA Results
- `pnpm typecheck`: passed (0 errors).
- `pnpm build`: passed:
  - `dist/index.html`: `2.54 kB` | gzip `0.89 kB`
  - `dist/assets/index-BAFCN7jv.css`: `51.35 kB` | gzip `9.08 kB`
  - `dist/assets/index-D8XoGnG5.js` (initial JS): `585.75 kB` | gzip `188.81 kB` (baseline was `431.24 kB` gzip; target `< 200 kB` gzip met)
  - `dist/assets/ProjectCaseStudy-DO_GVdYo.js`: `5.80 kB` | gzip `1.76 kB`
  - `dist/assets/not-found-Dh4qFaAQ.js`: `1.49 kB` | gzip `0.80 kB`
  - `dist/assets/Robot3D-Dg1MMBFB.js` (lazy desktop 3D chunk): `978.47 kB` | gzip `266.33 kB`
- `any` type audit across `src/`: 0 matches.
- Leftover removed file/package reference audit across `src/`: 0 matches.
- `TODO(pratheeksha)` audit: every placeholder is marked and listed in `TODO_FOR_OWNER.md`.
- Skipped items (noted in `TODO_FOR_OWNER.md`):
  - Live Chrome visual check (`360px`–`1440px`), Draco CDN runtime check, and Lighthouse audit could not execute in this environment because Chrome remote debugging (`DevToolsActivePort`) was unavailable and sandbox has no external network access for external link HTTP checks.

---

# V2 — Interactive Flying Robot, 3D Visuals, and Rich Case Studies (`redesign-v2`)

## GLB Inspection (`public/ai_robot.glb`)
- `animations`: `[]` (no embedded animation clips; procedural motion used instead).
- `nodes`: `Head_Head_0`, `Head_Ears_0`, `Head_Eyes_0`, `Antenna_light_0`, `LeftArm_HandCircleMat_0`.

## Phase A — One global 3D stage
- Created `src/lib/3d.ts` (Three.js-free so `three` stays out of the main bundle): `ROBOT_MODEL_URL`, `useGraphicsTier()` (`full` / `lite` / `off`), `localStorage` toggle helpers, `readCssHslColor()`, and `scheduleRobotPreload()` via `requestIdleCallback`.
- Created `src/lib/scrollState.ts` (module-level store for `progress`, `velocity`, `direction`, `scrollY`, `pointerX/Y`, `lastActivityTime`).
- Created `src/components/three/ScrollStateSync.tsx` (syncs from `useLenis` with native `window.scroll` fallback + `pointermove` on `full` tier).
- Created `src/components/three/Stage.tsx` (`fixed inset-0 z-0 pointer-events-none`, `frameloop="demand"`, `dpr={tier === "lite" ? 1 : [1, 1.5]}`, `visibilitychange` + 1.5s idle throttling).
- Removed `src/components/ui/Robot3D.tsx` and Hero's `useTransform` fade; kept `data-robot-anchor="hero" data-robot-side="right"` spacer.
- Route-gated `<Stage />` to `Portfolio.tsx` only (`/projects/:slug` mounts 0 `<canvas>` elements).

## Phase B — Scroll-driven flying robot
- Added `data-robot-anchor` and `data-robot-side` to all 9 sections (`hero`, `about`, `projects`, `experience`, `skills`, `education`, `hackathons`, `certificates`, `contact`).
- Created `src/data/robotBeats.ts` and `src/lib/stageState.ts` for data-driven section beats and interaction commands.
- Built `src/components/three/FlyingRobot.tsx`: measures DOM anchors on mount + debounced resize, builds a centripetal `CatmullRomCurve3`, damps along scroll (`THREE.MathUtils.damp`), banks/pitches/yaws with velocity, waves `LeftArm_HandCircleMat_0` on `contact` or "Say hi", adds a `full`-tier thruster glow, and supports the `⌘K` "Fly robot home" barrel roll.
- Created `src/components/three/RobotBubbleControl.tsx`: accessible bottom-right "Say hi" button (`min-h-[44px] min-w-[44px]`) with a real DOM `role="status"` speech bubble.

## Phase C — Background field, project tilt, skills constellation
- Created `src/components/three/BackgroundField.tsx`: single `Points` field (`1,100` points on `full`, `320` on `lite`) with scroll parallax and cursor displacement on `full`.
- Updated `src/components/sections/Projects.tsx`: added pointer-driven 3D tilt (`transformPerspective: 1000`, max ±5°/±4°, spring-damped) and radial spotlight on featured cards (fine pointer + non-reduced-motion only), plus hover/focus row publishing to `stageState` so the robot parks beside hovered project rows.
- Created `src/components/three/SkillsConstellation.tsx` and wired hover/focus in `src/components/sections/Skills.tsx`: renders an `InstancedMesh` Fibonacci sphere of skill nodes only while `#skills` is in view, highlighting the hovered/focused skill while keeping the DOM pill list as the accessible source of truth.

## Phase D — `projectinfo` data layer
- Found owner-supplied READMEs in `Project.md` and normalized all 7 projects into `src/data/projectinfo.ts` without inventing unconfirmed facts; created `PROJECTINFO_GUIDE.md`.
- Exported `getProjectDetails(slug)` in `src/data/projects.ts` merging `PROJECTS` with `PROJECT_INFO`.
- Added `scripts/check-projectinfo.ts` (`pnpm check:projects`) validating slugs, gallery `alt` text, `public/` file paths, non-empty strings, and URLs.
- Indexed `PROJECT_INFO` taglines and overviews in `src/components/ui/CommandPalette.tsx`.

## Phase E — Richer case-study pages
- Rebuilt `src/pages/ProjectCaseStudy.tsx` to render `Overview`, `Key features`, `Architecture`, `Challenges & solutions`, `Engineering decisions`, `Stack` (with rationale), `Results` (metrics tiles), `Gallery` (accessible `Dialog` lightbox), `Timeline`, `What I learned`, `What's next`, and `Previous / Next project` navigation.
- Added sticky desktop scroll-spy `"On this page"` outline via `IntersectionObserver`, dev-only `missing: ...` hints (`import.meta.env.DEV`), and dynamic `document.title` + `<meta name="description">`.

## Phase F — Polish, QA, docs
- Added visible **3D: On/Lite/Off** toggle button in `src/components/layout/Footer.tsx` (`aria-pressed`, `h-11`, persisted in `localStorage`) and **Toggle 3D effects** / **Fly robot home** in `CommandPalette.tsx`.
- Updated `README.md` and `TODO_FOR_OWNER.md`.

### Verification & Bundle Sizes (Before V2 -> After V2)
- `pnpm check:projects`: passed (`Verified 7 projectinfo entries against 7 projects.`).
- `pnpm typecheck`: passed (0 errors).
- `pnpm build`: passed:
  - `dist/index.html`: `2.54 kB` | gzip `0.89 kB`
  - `dist/assets/index-e8p3jFG_.css`: `54.34 kB` | gzip `9.44 kB` (before V2: `51.35 kB` / `9.08 kB` gzip)
  - `dist/assets/index-dhESAmQ_.js` (initial JS): `608.11 kB` | gzip `196.59 kB` (before V2: `585.75 kB` / `188.81 kB` gzip; `< 200 kB` gzip target met)
  - `dist/assets/ProjectCaseStudy-Bh2O4EUj.js`: `16.92 kB` | gzip `4.26 kB` (before V2: `5.80 kB` / `1.76 kB` gzip)
  - `dist/assets/not-found-DosLMI0a.js`: `1.49 kB` | gzip `0.80 kB`
  - `dist/assets/Stage-BVqrnCXd.js` (lazy 3D chunk): `965.65 kB` | gzip `263.28 kB` (before V2 `Robot3D`: `978.47 kB` / `266.33 kB` gzip)
- Skipped in this environment (documented in `TODO_FOR_OWNER.md`):
  - Live headless Chrome FPS profiling, `360px`–`1440px` visual inspection, CPU 4x throttle test, and Lighthouse mobile audit (browser automation / Chrome DevTools unavailable in this environment).
