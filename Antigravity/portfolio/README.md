# Personal Portfolio Website — M1 Foundation (Recovered & Extended)

A responsive, Apple-inspired editorial portfolio built with **React + Vite + JavaScript + CSS + SVG**, configured for static deployment on **Netlify**.

> **Workspace Organization Note:** This project lives in `portfolio/` inside `Antigravity/`, separated from unrelated projects (such as `ebook/` on Desktop).

---

## 1. Project Structure

```text
portfolio/
├── .gitignore
├── index.html                  # SEO metadata, Open Graph, theme/lang pre-init
├── netlify.toml                # Netlify build, publish ("dist"), headers & SPA redirect
├── package.json                # React 18 + Vite 5
├── vite.config.js              # Static build output to dist/
├── README.md
├── PROJECT_STATUS.md
├── QA_CHECKLIST.md
├── ROADMAP_M2_M7.md
├── RECOVERY_REPORT.md
├── public/
│   ├── favicon.svg
│   └── downloads/              # Starter downloadable templates
│       ├── m1-portfolio-overview.md
│       ├── m2-dataset-proposal-template.csv
│       └── m3-research-brief-template.md
└── src/
    ├── main.jsx
    ├── App.jsx                 # Public portfolio + isolated /admin route switch
    ├── admin/
    │   └── AdminWorkspace.jsx  # Separated Admin Upload Preparation workspace
    ├── utils/
    │   └── fileTypes.js        # File-type icons, formatting, CSV parser & preview rules
    ├── data/
    │   ├── siteConfig.js       # Student placeholder profile, links, audio path
    │   ├── translations.js     # Complete EN / KO UI dictionary
    │   ├── portfolioData.js    # Projects, Research, Motion, Gallery, Roadmap
    │   └── resourcesData.js    # Unified resource catalog with public/private visibility
    ├── hooks/
    │   ├── useTheme.js         # Light / Dark mode + localStorage
    │   ├── useLanguage.js      # EN / KO toggle + <html lang> + document.title
    │   ├── useAmbientMusic.js  # Music ON by default + autoplay fallback + Web Audio pad
    │   ├── useScrollSpy.js     # Active section highlighting
    │   └── useResourceCatalog.js # Public-filtered catalog + local session admin actions
    ├── styles/
    │   ├── tokens.css          # Editorial color palette & typography tokens
    │   ├── global.css          # Reset, accessibility, skip link, button primitives
    │   └── sections.css        # Responsive layouts, modals, resources & admin UI
    ├── integrations/
    │   ├── M2_M7_INTEGRATION.md
    │   └── storageBoundary.js  # Static session boundary + Supabase Auth/Storage stub
    └── components/
        ├── Icons.jsx
        ├── PlaceholderArt.jsx
        ├── ResourceCard.jsx
        ├── ResourcePreviewModal.jsx
        ├── ResourceList.jsx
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

## 2. Local Run Instructions

Requires **Node.js 18+** (Node 20 LTS recommended) and `npm`.

```bash
cd portfolio
npm install
npm run dev
```

Vite starts the local dev server at `http://localhost:5173`.

- **Separated Admin Preparation View:** Open `http://localhost:5173/#/admin` (or `/admin`) directly in your browser. It is intentionally omitted from public navigation. Note that static-frontend file uploads stay in local browser session memory only until Supabase Storage + Auth are connected.

---

## 3. Production Build & Preview

```bash
cd portfolio
npm run build
npm run preview
```

---

## 4. Deploying to Netlify

`portfolio/netlify.toml` is already configured:

- **Build command:** `npm run build`
- **Publish directory:** `dist` (or `portfolio/dist` depending on Git root)
- **Base directory:**
  - Set **Base directory** to `portfolio` if your Git repository root is the parent `Antigravity/` folder.
  - Leave **Base directory** empty if your Git repository root is `portfolio/` itself.
- **SPA Redirect:** `/* -> /index.html (200)` handles `/admin` and direct links cleanly.

---

## 5. Customizing Placeholders

- **Student identity, email & social links:** `src/data/siteConfig.js` (set `configured: true` and real URLs on `github`/`linkedin` when ready).
- **Resources & files:** `src/data/resourcesData.js` and `public/downloads/`.
- **Projects, research, motion & gallery:** `src/data/portfolioData.js` and `src/data/translations.js`.
