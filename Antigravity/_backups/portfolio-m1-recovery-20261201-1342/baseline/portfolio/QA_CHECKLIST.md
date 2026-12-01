# QA Checklist — M1 Foundation

Status legend:
- `[x]` Verified statically in files written/inspected during this session.
- `[ ]` **Not yet verified at runtime** (requires Node.js + `npm install` + `npm run build` + browser check).

---

## 1. Structure & Configuration (Static Audit)

- [x] Separate `portfolio/` folder created cleanly alongside existing `ebook/` folder.
- [x] `package.json` defines `react`, `react-dom`, `@vitejs/plugin-react`, `vite` and `dev` / `build` / `preview` scripts.
- [x] `vite.config.js` outputs static bundle to `dist/`.
- [x] `netlify.toml` sets `command = "npm run build"`, `publish = "dist"`, headers, and SPA redirect.
- [x] All 8 required sections (`home`, `about`, `projects`, `research`, `motion`, `gallery`, `archive`, `contact`) exist and match `siteConfig.sections` anchor IDs.
- [x] All starter download paths (`/downloads/m1-portfolio-overview.md`, `/downloads/m2-dataset-proposal-template.csv`, `/downloads/m3-research-brief-template.md`) exist in `public/downloads/`.
- [x] All placeholder content is explicitly labeled as placeholder without fabricated results or personal awards.

---

## 2. Build & Deployment (Pending Node.js)

- [ ] Run `cd portfolio && npm install` without dependency errors.
- [ ] Run `npm run build` and confirm `portfolio/dist/index.html` and `portfolio/dist/assets/*` build cleanly with zero errors.
- [ ] Run `npm run preview` and inspect browser console for zero runtime errors or 404s.
- [ ] Deploy `portfolio` to Netlify and confirm live public URL loads cleanly.

---

## 3. Functional & Responsive Checks (Pending Live Browser Test)

- [ ] **Navigation & Links:** Click all 8 header/mobile links and verify smooth scrolling and active highlight.
- [ ] **Responsive Layouts:** Inspect desktop (`1280px+`), tablet (`768px–1020px`), and mobile (`375px`) viewports; confirm mobile menu drawer opens/closes properly and there is no horizontal overflow.
- [ ] **Language Toggle (`EN / KO`):** Toggle language and verify `<html lang>`, document title, nav labels, filters, cards, and modal text update accurately.
- [ ] **Theme Toggle (`Light / Dark`):** Toggle theme and verify `data-theme`, contrast, and persistence across page reload.
- [ ] **Project Category Filtering:** Click `All`, `Data Analysis`, `Academic`, `Visual Design`, `Interactive Ebook` and verify filtered cards and item counts update.
- [ ] **Project Detail Modal:** Open a card with `Inspect Details`, verify `Escape` and close button dismiss it and restore focus.
- [ ] **Background Music Controls:** Confirm initial state is `ON` (playing or `Sound Ready` if browser blocks autoplay), starts cleanly on first interaction when blocked, and immediately stops when toggled `OFF`.
- [ ] **Archive Downloads:** Click download links for `.md` and `.csv` starter templates and confirm download succeeds.
