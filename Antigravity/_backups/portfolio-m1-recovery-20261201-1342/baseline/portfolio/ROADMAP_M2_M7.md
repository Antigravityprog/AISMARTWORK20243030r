# Roadmap: M2 – M7 Integration Plan

This roadmap outlines how each upcoming milestone attaches cleanly to the M1 foundation inside `portfolio/`.

---

## M2 — Dataset Selection & Research Topic
- **Goal:** Select a verified open or academic dataset, define the research question, and document data schema & license.
- **Integration Points:**
  - Fill out `public/downloads/m2-dataset-proposal-template.csv`.
  - Update `researchItems[0]` (`res-m2-topic`) and `portfolioProjects[0]` in `src/data/portfolioData.js`.
  - Update `roadmapMilestones` status for `M2` in `src/data/portfolioData.js`.

## M3 — Data Analysis & Research Report
- **Goal:** Execute reproducible data cleaning and statistical analysis, generate verified charts, and compile the written report.
- **Integration Points:**
  - Replace `[Placeholder]` text in `researchItems[1]` (`res-m3-report`) with verified methodology and findings.
  - Place the compiled PDF report in `public/downloads/` and set `available: true` plus `href` on `arc-final-pdf` in `src/data/portfolioData.js`.
  - Optionally embed verified chart images in `Projects` / `Research`.

## M4 — Generated Images & Visual Assets
- **Goal:** Curate high-resolution generated visual assets and editorial design plates with consistent color direction.
- **Integration Points:**
  - Save optimized `.webp` / `.png` assets inside `public/images/`.
  - Update `galleryItems` in `src/data/portfolioData.js` and replace `<PlaceholderArt />` inside `src/components/Gallery.jsx` where real plates are ready.

## M5 — Motion Effect
- **Goal:** Produce motion graphics reels (kinetic title opener, data storytelling reel, UI micro-motion specs).
- **Integration Points:**
  - Place compressed `.mp4` / `.webm` clips in `public/motion/`.
  - Mount a lightweight `<video controls playsInline muted>` or postered player inside `.motion-canvas` in `src/components/MotionSection.jsx`.
  - Update `motionItems` durations and descriptions in `src/data/portfolioData.js`.

## M6 — Interactive Ebook
- **Goal:** Integrate the interactive spread-based ebook publication into the portfolio.
- **Integration Points:**
  - Place built ebook static assets in `public/ebook/` (or integrate existing `../ebook` assets once finalized) so Netlify serves them at `/ebook/`.
  - Connect the primary button in `Archive.jsx` (`.ebook-slot-card`) and `proj-interactive-ebook` in `portfolioData.js` to launch `/ebook/`.

## M7 — Final Integration & Public Deployment
- **Goal:** Replace all remaining placeholders, run full build and cross-device QA, and publish on Netlify.
- **Integration Points:**
  - Replace all student identity fields, email, and social links in `src/data/siteConfig.js`.
  - Optionally add a licensed ambient audio track in `public/audio/` and set `backgroundAudioSrc` in `siteConfig.js`.
  - Run `npm run build` and complete all unchecked items in `QA_CHECKLIST.md` on the live Netlify URL.
