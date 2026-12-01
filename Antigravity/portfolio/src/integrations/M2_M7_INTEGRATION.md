# Future Integration Guide (M2–M7)

This folder (`src/integrations/`) marks the exact hook points where upcoming milestones attach to the M1 foundation without rewriting the core layout:

- **M2 (Dataset Selection & Topic):** Update `researchItems[0]` and `portfolioProjects[0]` in `src/data/portfolioData.js`, and place metadata schemas in `public/downloads/`.
- **M3 (Data Analysis & Report):** Replace placeholder text in `researchItems[1]`, upload compiled PDF report to `public/downloads/`, and flip `available: true` on `arc-final-pdf` in `portfolioData.js`.
- **M4 (Generated Images & Visual Assets):** Add generated images under `public/images/` and swap `<PlaceholderArt />` in `Gallery.jsx` / `Projects.jsx` with responsive `<img>` elements when assets are ready.
- **M5 (Motion Effect):** Place `.mp4` / `.webm` reels in `public/motion/` and mount a `<video>` or interactive motion player inside `.motion-canvas` in `MotionSection.jsx`.
- **M6 (Interactive Ebook):** Link or embed the interactive ebook module (e.g., from `public/ebook/` or a dedicated component) from the `.ebook-slot-card` action in `Archive.jsx` and `proj-interactive-ebook`.
- **M7 (Final Integration & Deployment):** Update `siteConfig.js` with real student identity, custom audio in `public/audio/`, and run final Netlify build & browser QA.
