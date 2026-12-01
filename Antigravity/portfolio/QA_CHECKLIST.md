# QA Checklist — M1 Recovery & Completion

Status legend:
- `[x]` Verified statically by code/file inspection and Python static audit during this session.
- `[ ]` **NOT VERIFIED at runtime** (blocked because `node` and `npm` are not currently installed in this Windows environment).

---

## 1. Recovery & Workspace Safety (Verified)

- [x] Timestamped backup of `portfolio-m1-bundle.txt` and unmodified baseline saved in `_backups/portfolio-m1-recovery-20261201-1342/`.
- [x] Unrelated folders (`C:\Users\HALLYM\Desktop\ebook` and `portfolio-m1-bundle.txt`) left untouched.
- [x] All 39 original files extracted and accounted for before edits.

## 2. Static Code, Asset & Security Audit (Verified)

- [x] `package.json` is valid JSON with `dev`, `build`, `preview` scripts.
- [x] Zero missing relative imports across all `.js`/`.jsx` files in `src/`.
- [x] All static download URLs in `src/data/resourcesData.js` exist under `public/downloads/`.
- [x] Public sections strictly consume `publicResources` (`visibility === 'public'`).
- [x] Admin UI (`src/admin/AdminWorkspace.jsx`) is completely absent from public components (`src/components/*`).
- [x] No hardcoded secrets, API keys, service-role tokens, or fake login checks exist in `src/`.
- [x] `netlify.toml` configured with `command = "npm run build"`, `publish = "dist"`, SPA redirect, and security headers.

## 3. Build & Deployment (NOT VERIFIED — Node.js / npm Required)

- [ ] Run `cd portfolio && npm install` cleanly.
- [ ] Run `npm run build` and confirm `portfolio/dist/index.html` and `portfolio/dist/assets/*` build with zero errors.
- [ ] Run `npm run dev` (`http://localhost:5173`) or `npm run preview` with zero console errors or 404s.
- [ ] Deploy to Netlify (`Base directory`: `portfolio` if Git root is `Antigravity/`, or empty if Git root is `portfolio/`).

## 4. Browser Functional & Responsive Checks (NOT VERIFIED — Browser Test Pending)

- [ ] **Navigation & Mobile Drawer:** Test all 8 anchor links on desktop (`1280px+`), tablet (`768px–1020px`), and mobile (`375px`); confirm drawer open/close, Escape key, and zero horizontal overflow.
- [ ] **Language & Theme Toggles:** Toggle `EN · KO` and `Light / Dark` mode across public sections, modals, and `/admin`.
- [ ] **Projects & Modal:** Filter categories, inspect tags, open project modal, verify `Tab` focus-trap, `Escape` close, and linked public resource cards.
- [ ] **Research, Motion & Gallery:** Verify Research linked files, Motion slot switching & unavailable state, and Gallery plate inspection modal.
- [ ] **Archive Search/Filter/Sort & File Preview/Download:**
  - [ ] Search by title/filename/folder and filter by folder or file-type group.
  - [ ] Sort by Newest, Title, File Type, Size.
  - [ ] Preview `.md` and `.csv` templates inline and download `.md` / `.csv` files.
- [ ] **Contact & Ambient Music:** Verify `Copy Email`, `mailto:`, unconfigured placeholder states, and ambient music autoplay/toggle behavior.
- [ ] **Admin Preparation (`/admin` or `#/admin`):** Upload a local test file (PDF/image/CSV/PPTX/IPYNB), edit metadata, toggle `Private` vs `Public`, verify `Private` stays hidden on public `/`, replace/delete file, and export JSON manifest.
