# Personal Portfolio Website — Foundation (M1)

A lightweight, responsive, Apple-inspired editorial portfolio built with **React + Vite + JavaScript + CSS + SVG**, configured for static deployment on **Netlify**.

> **Workspace Organization Note:** This project lives inside the dedicated `portfolio/` folder so it stays clearly separated from the existing `ebook/` directory in the parent workspace.

---

## 1. Project Structure

```text
portfolio/
├── .gitignore
├── index.html                  # SEO metadata, Open Graph, theme/lang pre-init
├── netlify.toml                # Netlify build, publish ("dist"), headers & SPA redirect
├── package.json                # Minimal dependencies (React 18 + Vite 5)
├── vite.config.js              # Static build output to dist/
├── README.md
├── PROJECT_STATUS.md
├── QA_CHECKLIST.md
├── ROADMAP_M2_M7.md
├── public/
│   ├── favicon.svg
│   └── downloads/              # Starter downloadable templates
│       ├── m1-portfolio-overview.md
│       ├── m2-dataset-proposal-template.csv
│       └── m3-research-brief-template.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   ├── siteConfig.js       # Student placeholder profile, links, audio path
    │   ├── translations.js     # Complete EN / KO UI dictionary
    │   └── portfolioData.js    # Projects, Research, Motion, Gallery, Archive, Roadmap
    ├── hooks/
    │   ├── useTheme.js         # Light / Dark mode + localStorage
    │   ├── useLanguage.js      # EN / KO toggle + <html lang> + document.title
    │   ├── useAmbientMusic.js  # Music ON by default + autoplay fallback + Web Audio pad
    │   └── useScrollSpy.js     # Active section highlighting
    ├── styles/
    │   ├── tokens.css          # Editorial color palette & typography tokens
    │   ├── global.css          # Reset, accessibility, skip link, button primitives
    │   └── sections.css        # Responsive layouts for all 8 sections + modal
    ├── integrations/
    │   └── M2_M7_INTEGRATION.md
    └── components/
        ├── Icons.jsx
        ├── PlaceholderArt.jsx
        ├── Header.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Projects.jsx
        ├── ProjectModal.jsx
        ├── Research.jsx
        ├── MotionSection.jsx
        ├── Gallery.jsx
        ├── Archive.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

---

## 2. Prerequisites & Local Development

Requires **Node.js 18+** (Node 20 LTS recommended) and `npm`.

```bash
cd portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## 3. Building & Local Preview

```bash
cd portfolio
npm run build
npm run preview
```

- **Build command:** `npm run build`
- **Publish directory:** `dist`

---

## 4. Deploying to Netlify

`netlify.toml` is already configured inside `portfolio/`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

### Option A — Git Repository + Netlify UI (Recommended)
1. Push your repository to GitHub/GitLab/Bitbucket.
2. In Netlify, choose **Add new site → Import an existing project**.
3. If the Git repo root is the parent folder (`Antigravity/`), set **Base directory** to `portfolio`.
   - Build command: `npm run build`
   - Publish directory: `portfolio/dist` (or `dist` when Base directory is `portfolio`).
4. Deploy and verify the generated `*.netlify.app` URL.

### Option B — Netlify CLI / Drag-and-Drop
1. Run `npm install && npm run build` inside `portfolio/`.
2. Upload the generated `portfolio/dist/` folder via Netlify Drop or `netlify deploy --prod --dir=dist`.

---

## 5. Customizing Placeholder Content

- **Student identity & links:** Edit `src/data/siteConfig.js`.
- **Optional background audio file:** Place an `.mp3`/`.ogg` file in `public/audio/` and set `backgroundAudioSrc: '/audio/your-file.mp3'` in `src/data/siteConfig.js`. When `null`, a built-in gentle Web Audio API harmonic pad is used.
- **Projects, research, motion, gallery & downloads:** Edit `src/data/portfolioData.js` and `src/data/translations.js`.
