# TODO for Owner (Pratheeksha)

Items below require real assets, confirmation, or external dashboard setup that cannot be fabricated.

## Assets & Media
- [ ] **Verify 3D robot rendering**: Open the dev server (`pnpm dev`) and confirm `public/ai_robot.glb` (Draco-compressed from 676 KB to 62 KB) loads cleanly with no console errors; if Draco CDN is blocked in your environment, restore the uncompressed GLB from `git show master:public/ai_robot.glb > public/ai_robot.glb`.
- [ ] **Resume PDF**: Add your resume at `public/resume.pdf` (Navbar, Hero, and Command Palette link to `/resume.pdf`).
- [ ] **Per-project missing `projectinfo` fields & media** (see `PROJECTINFO_GUIDE.md`, run `pnpm check:projects` after adding):
  - `careerguide-ai`: cover screenshot/demo video, `architecture.diagram` (`public/diagrams/careerguide-ai.svg`), `challenges`, `decisions`, `metrics`, `gallery`, `timeline`, `learnings`, `duration`.
  - `multimodal-rag-system`: cover screenshot/demo video, `architecture.diagram` (`public/diagrams/multimodal-rag-system.svg`), `challenges`, `decisions`, `metrics` (benchmark latency/accuracy if measured), `gallery`, `timeline`, `learnings`, `duration`.
  - `phoenix-aesthetics`: cover screenshot/demo video, `architecture.diagram` (`public/diagrams/phoenix-aesthetics.svg`), `challenges`, `decisions`, `metrics`, `gallery`, `timeline`, `learnings`, `live` URL if deployed.
  - `sentiment-analysis`: cover/confusion-matrix `gallery` screenshots, `decisions`, `timeline`, `learnings`.
  - `movie-recommendation-system`: cover screenshot, `challenges`, `decisions`, `metrics` (confirm what the previously listed `93% Relevance S-Score` measured before adding), `gallery`, `learnings`.
  - `tailor-service`: cover/app `gallery` screenshots, `challenges`, `decisions`, `timeline`, `learnings`.
  - `grievance-tracker`: cover/dashboard `gallery` screenshots, `challenges`, `decisions`, `timeline`, `learnings`.
- [ ] **OpenGraph image**: Current `public/opengraph.jpg` is `1280x720`; replace with a `1200x630` image for optimal social preview framing.
- [ ] **Backup & delete `ai-robot/`**: Copy `ai-robot/` (`.rar`, `.fbx`, textures) to a backup folder outside this repository and delete the local `ai-robot/` folder.

## Metrics & Copy Confirmation
- [ ] **Availability & Hero subhead**: Confirm your target internship / full-time availability date and one-line recent highlight in Hero.
- [ ] **Sentiment Analysis metric**: Confirm exact dataset/split/definition for `91.2% Test Accuracy` (and what `Zero-Bias Filter` referred to; currently excluded from prominent chips).
- [ ] **Movie Recommendation System metric**: Confirm what `93% Relevance S-Score` measured (removed from prominent chips until confirmed).
- [ ] **About stats**: Confirm exact counts/wording if displaying internship/project/award summary tiles (`2 Research Internships`, `3 Technical Wins`, etc.).
- [ ] **Hackathon years & Credly URL**: Confirm the exact years for CodeSprint and MSME Hackathon (`src/data/hackathons.ts`), and fix the truncated IBM Credly badge URL (`https://www.credly.com/badges/27da7e5c-c256-...`) in `src/data/certificates.ts`.
- [ ] **Deploy live demos**: Deploy 2–3 additional projects (e.g., Phoenix Aesthetics, Multi-Modal RAG demo, or Salus) and add their `live` URLs in `src/data/projects.ts`.

## External Services & Deployment
- [ ] **Formspree contact form**: Create a Formspree form, set `VITE_FORMSPREE_ENDPOINT` in Vercel Environment Variables (and `.env` locally if testing).
- [ ] **Vercel Analytics**: Enable Web Analytics in your Vercel project dashboard.
- [ ] **Case study learnings & screenshots**: Fill in the `TODO(pratheeksha)` `learnings` / notes in `src/data/projects.ts` and add `docs/preview.png` for `README.md`.
- [ ] **Browser, 3D & Lighthouse QA**: Run `pnpm build && pnpm serve`, verify visually across `360px`, `390px`, `768px`, `1024px`, and `1440px` (confirm robot stays in margins/gutters and never covers text, tap targets >= 44px, keyboard-only navigation for "Say hi", 3D toggle, `⌘K` palette, and case-study outline, CPU 4x throttle tier drop, and reduced motion), and run Lighthouse (mobile) targeting Performance >= 85 (3D on) / >= 90 (3D off), Accessibility >= 95, SEO >= 95.
- [ ] **Merge & deploy**: Review branch `redesign-v2` (and `redesign`), test locally, then merge into `master` / `main` to deploy.
