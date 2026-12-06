# TODO for Owner (Pratheeksha)

Items below require real assets, confirmation, or external dashboard setup that cannot be fabricated.

## Assets & Media
- [x] **Verify 3D robot rendering and Hero controls**: Confirmed the robot renders prominently in the Hero, with working Say hi/Spin controls and a drag-to-rotate target in the local browser preview.
- [ ] **Confirm hand wave on target devices**: The bundled model has no wrist bone; the wave now pivots its isolated hand mesh. Check its motion on a physical phone and replace the model if a fully rigged wrist is desired.
- [x] **Local Draco + robot compression**: `public/ai_robot.glb` is recompressed to approximately 62 KB and the Draco decoder is hosted under `public/draco/` instead of a third-party CDN.
- [ ] **Resume PDF**: Add your resume at `public/resume.pdf` (Navbar, Hero, and Command Palette link to `/resume.pdf`).
- [x] **Resume guard**: The build and Story Deck now omit the Resume link unless `public/resume.pdf` exists.
- [x] **Project case-study data**: All 7 projects in `src/data/projects.ts` have matching entries in `src/data/projectinfo.ts`; `pnpm check:projects` passes.
- [x] **Architecture diagrams**: All 7 project case studies have a matching SVG under `public/diagrams/`.
- [ ] **Per-project missing `projectinfo` fields & media** (see `PROJECTINFO_GUIDE.md`, run `pnpm check:projects` after adding):
  - [x] `careerguide-ai`: cover image and architecture diagram are present; still need `challenges`, `decisions`, `metrics`, `gallery`, `timeline`, `learnings`, `duration`, and a demo video if available.
  - [x] `multimodal-rag-system`: cover image and architecture diagram are present; still need `challenges`, `decisions`, `metrics` (benchmark latency/accuracy if measured), `gallery`, `timeline`, `learnings`, `duration`, and a demo video if available.
  - [x] `phoenix-aesthetics`: cover image and architecture diagram are present; still need `challenges`, `decisions`, `metrics`, `gallery`, `timeline`, `learnings`, and a live URL if deployed.
  - `sentiment-analysis`: cover/confusion-matrix `gallery` screenshots, `decisions`, `timeline`, `learnings`.
  - `movie-recommendation-system`: cover screenshot, `challenges`, `decisions`, `metrics` (confirm what the previously listed `93% Relevance S-Score` measured before adding), `gallery`, `learnings`.
  - `tailor-service`: cover/app `gallery` screenshots, `challenges`, `decisions`, `timeline`, `learnings`.
  - `grievance-tracker`: cover/dashboard `gallery` screenshots, `challenges`, `decisions`, `timeline`, `learnings`.
- [ ] **OpenGraph image**: Current `public/opengraph.jpg` is `1280x720`; replace with a `1200x630` image for optimal social preview framing.
- [ ] **New OpenGraph image**: Regenerate `public/opengraph.jpg` at 1200×630 from the V4 Hero.
- [ ] **Optional profile photo**: Add `public/profile.jpg` to show the optional About-slide portrait; without it, the slide remains content-only.
- [x] **Remove local `ai-robot/` source folder**: The repository no longer contains the local `ai-robot/` source folder. Confirm the original `.rar`, `.fbx`, and texture files are backed up outside the repository.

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
- [ ] **Cinematic visual QA**: Verify the 9-chapter scroll timeline at 360, 390, 768, 1024, and 1440 px, including the three featured project slides and grouped remaining projects, reverse scrubbing, hash jumps, touch/keyboard navigation, and case-study back-navigation.
- [x] **Transition cleanup spot-check**: Confirmed one active slide remains visible after settling on a project beat; removed the pixel overlay that left square artifacts.
- [x] **Initial responsive screenshots**: Desktop, tablet, phone, and Plain-view phone captures are saved under `docs/qa/`; final Lighthouse and interaction QA remain pending.
- [ ] **Merge & deploy**: Review branch `redesign-v2` (and `redesign`), test locally, then merge into `master` / `main` to deploy.
