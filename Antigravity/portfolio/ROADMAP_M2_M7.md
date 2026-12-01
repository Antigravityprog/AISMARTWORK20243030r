# Roadmap: M2 – M7 Integration Plan

This roadmap outlines how each upcoming milestone attaches cleanly to the recovered M1 foundation inside `portfolio/`.

---

## M2 — Dataset Selection & Research Topic
- **Goal:** Select a verified open or academic dataset, define the research question, and document data schema & license.
- **Integration Points:**
  - Populate `public/downloads/m2-dataset-proposal-template.csv` or add dataset files to `public/downloads/` and `src/data/resourcesData.js` (`visibility: 'public'`, linked via `projectIds: ['proj-data-foundation']`).
  - Update `researchItems[0]` (`res-m2-topic`), `portfolioProjects[0]`, and `roadmapMilestones` status in `src/data/portfolioData.js`.

## M3 — Data Analysis & Research Report
- **Goal:** Execute reproducible data cleaning and statistical analysis, generate verified charts, and compile the written report.
- **Integration Points:**
  - Replace `[Placeholder]` text in `researchItems[1]` (`res-m3-report`) with verified methodology and findings.
  - Place the compiled PDF report (and optional `.ipynb` / `.py` / `.csv` files) in `public/downloads/` and set `available: true` + `url` on `arc-final-pdf` in `src/data/resourcesData.js`.

## M4 — Generated Images & Visual Assets
- **Goal:** Curate high-resolution generated visual assets and editorial design plates with consistent color direction.
- **Integration Points:**
  - Save optimized `.webp` / `.png` assets inside `public/images/`.
  - Update `galleryItems` in `src/data/portfolioData.js` and render responsive `<img>` plates inside `src/components/Gallery.jsx` where real plates are ready.

## M5 — Motion Effect
- **Goal:** Produce motion graphics reels (kinetic title opener, data storytelling reel, UI micro-motion specs).
- **Integration Points:**
  - Place compressed `.mp4` / `.webm` clips in `public/motion/`.
  - Update `src/components/MotionSection.jsx` to render `<video controls playsInline muted>` inside `.motion-canvas` when a `videoUrl` is present on the selected `motionItems` entry, removing the unavailable badge for populated slots.

## M6 — Interactive Ebook
- **Goal:** Integrate the interactive spread-based ebook publication into the portfolio.
- **Integration Points:**
  - Place built ebook static assets in `public/ebook/` (kept separate from the original Desktop `ebook/` workspace) so Netlify serves them at `/ebook/`.
  - Connect the primary button in `Archive.jsx` (`.ebook-slot-card`) and `proj-interactive-ebook` in `portfolioData.js` to launch `/ebook/`.

## M7 — Backend Storage Boundary, Final Content & Public Launch
- **Goal:** Replace all placeholders, optionally connect Supabase Storage + Auth, run full build and cross-device QA, and publish on Netlify.
- **Integration Points:**
  - Replace all student identity fields, email, and `configured: true` social links in `src/data/siteConfig.js`.
  - If online admin uploads are desired beyond static commits, implement `src/integrations/storageBoundary.js` with `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`, Supabase Auth, and RLS policies (`visibility = 'public'` for anonymous reads).
  - Run `npm install && npm run build`, verify at `localhost:5173` and `*.netlify.app`, and complete all items in `QA_CHECKLIST.md`.
