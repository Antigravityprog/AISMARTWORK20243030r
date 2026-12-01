# Project Status — M1 Foundation

**Stage:** M1 (Foundation Architecture)
**Workspace Folder:** `portfolio/` (separated cleanly from existing `ebook/` directory)

---

## 1. Completed in M1 (Source & Configuration)

- **Architecture & Tooling:**
  - React 18 + Vite 5 static application (`package.json`, `vite.config.js`).
  - Netlify deployment configuration (`netlify.toml` with `npm run build` and `dist` publish directory, security/cache headers, SPA fallback).
  - SEO metadata, Open Graph tags, Twitter tags, and SVG favicon (`index.html`, `public/favicon.svg`).
- **Design System & Accessibility:**
  - Editorial color palette (white, deep navy, soft gray, blue/cyan accents) in `src/styles/tokens.css`.
  - Light and Dark mode with system preference fallback and `localStorage` persistence (`useTheme.js`).
  - Skip-to-content link, keyboard-accessible controls, ARIA attributes, `prefers-reduced-motion` support.
- **Unified Website Sections (8/8):**
  - `Home` (`Hero.jsx`)
  - `About` (`About.jsx` + M1–M7 integration map)
  - `Projects` (`Projects.jsx` + category filter + accessible `ProjectModal.jsx`)
  - `Research` (`Research.jsx` + M2/M3 placeholders)
  - `Motion` (`MotionSection.jsx` + M5 16:9 kinetic preview stage)
  - `Gallery` (`Gallery.jsx` + M4 crisp vector plate placeholders)
  - `Archive` (`Archive.jsx` + working starter downloads in `public/downloads/` + M6 interactive ebook slot)
  - `Contact` (`Contact.jsx` + clipboard copy + mailto + placeholder external links)
- **Core Interactive Features:**
  - Korean / English (`KO` / `EN`) bilingual toggle (`useLanguage.js`, `translations.js`).
  - Background music toggle initially configured `ON`, with Web Audio API ambient synthesizer and graceful autoplay-restriction recovery on first user interaction (`useAmbientMusic.js`).
  - Zero fabricated awards, personal achievements, or research findings.

---

## 2. Unverified / Pending Local Execution (Important)

During this session on the local Windows machine, **Node.js and `npm` were not installed** in the system environment, and network access is disabled in the execution sandbox. Consequently, the following runtime steps could **not** be executed here and remain **pending verification**:

1. `npm install` (installing `react`, `react-dom`, `@vitejs/plugin-react`, `vite`).
2. `npm run build` (verifying Vite production bundle generation into `portfolio/dist/`).
3. Live browser verification against the running Vite server (testing interactive clicks for KO/EN, Light/Dark, category filter, project modal, music autoplay/toggle, responsive viewports, and file downloads).
4. Live Netlify deployment verification on a public `*.netlify.app` URL.

See [QA_CHECKLIST.md](./QA_CHECKLIST.md) for exact verification status per item.
