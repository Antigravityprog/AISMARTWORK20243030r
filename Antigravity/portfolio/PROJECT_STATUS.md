# Project Status — M1 Recovery & Completion

**Stage:** M1 (Recovered Baseline + UI Refinement + File Resource System + Admin Upload Prep)  
**Workspace Folder:** `portfolio/` (isolated from `C:\Users\HALLYM\Desktop\ebook` and `portfolio-m1-bundle.txt`)  
**Recovery Source:** `portfolio-m1-bundle.txt` (39 baseline files restored)  
**Timestamped Backup:** `_backups/portfolio-m1-recovery-20261201-1342/`

---

## 1. Completed in M1

- **Workspace Recovery & Preservation:**
  - Recovered all 39 original M1 files from `portfolio-m1-bundle.txt` into `portfolio/`.
  - Preserved untouched baseline + bundle in `_backups/portfolio-m1-recovery-20261201-1342/`.
  - Left unrelated `ebook/` directory on Desktop untouched.
- **Public Sections (8/8 Refined):**
  - `Home` (`Hero.jsx`): Editorial intro, metrics panel, primary/secondary navigation CTAs.
  - `About` (`About.jsx`): Structured editable placeholders (`siteConfig.js`), core disciplines, M1–M7 roadmap.
  - `Projects` (`Projects.jsx`, `ProjectModal.jsx`): Category filtering, discipline tags, accessible modal with `Tab` focus-trap, and associated public file resources.
  - `Research` (`Research.jsx`): M2/M3 research slots + linked public research templates/files via reusable `ResourceList`.
  - `Motion` (`MotionSection.jsx`): Interactive motion slot selector + explicit unavailable media state (`Video file not attached yet (M5)`).
  - `Gallery` (`Gallery.jsx`): Responsive vector plates, click-to-inspect modal (`Escape`/backdrop close + focus restoration), and empty state handling.
  - `Archive` (`Archive.jsx`): Folder filtering, keyword search, file-type group filter, sorting (`Newest`, `Title`, `File Type`, `File Size`), reset button, and M6 Ebook reserved card.
  - `Contact` (`Contact.jsx`): Email copy with `execCommand` fallback and failure notice, `mailto:` link, and honest unconfigured state for placeholder GitHub/LinkedIn slots.
- **Reusable File Resource System (`ResourceCard.jsx`, `ResourcePreviewModal.jsx`, `ResourceList.jsx`, `fileTypes.js`):**
  - Displays title, filename, file-type icon + extension badge, size (if known), date (if known), description, folder tag, and visibility badge (admin context only).
  - Supports browser preview for PDF (`iframe`), images (`<img>`), video (`<video>`), audio (`<audio>`), CSV/TSV (parsed table), Markdown/Text/Code (`<pre>`), and Jupyter `.ipynb` (parsed cell viewer).
  - Honestly indicates download-required for Office binaries (`PPT/PPTX`, `DOC/DOCX`, `XLS/XLSX`, `HWP/HWPX`) and archives (`ZIP`, `TAR`, `7Z`, `RAR`).
  - Public views strictly filter `visibility === 'public'`.
- **Separated Admin Upload Preparation (`src/admin/AdminWorkspace.jsx`, `src/integrations/storageBoundary.js`, `src/hooks/useResourceCatalog.js`):**
  - Accessible ONLY at `/admin` or `#/admin` — zero admin links or UI appear on public pages.
  - Supports session file upload (drag/drop or picker), metadata editing (EN/KO titles, descriptions, folder/subfolder, category, date, visibility, project associations), file replacement, deletion, search/filter/sort, and JSON manifest export.
  - Includes explicit static-frontend boundary notices and a Supabase Storage/Auth integration stub with zero secret keys and zero fake login.

---

## 2. Unverified / Pending Runtime Execution

During this recovery session on Windows, **`node`, `npm`, and `git` were not installed / not present on `PATH`** (likely due to the workstation state reset). Because Node/npm and a live Vite dev server were unavailable, the following items are **NOT VERIFIED** at runtime:

1. `npm install` (installing `react`, `react-dom`, `@vitejs/plugin-react`, `vite`).
2. `npm run build` (producing `portfolio/dist/`).
3. Live server at `http://localhost:5173` and browser QA (KO/EN toggle, Light/Dark mode, audio autoplay fallback, responsive mobile drawer, file preview/download interactions, `/admin` workflow).
4. Live Netlify deployment (`*.netlify.app`).

Static Python checks confirmed valid `package.json`, zero missing relative imports in `src/`, verified static files in `public/downloads/`, zero admin references inside public components, and balanced syntax delimiters. See `QA_CHECKLIST.md` and `RECOVERY_REPORT.md` for full details.
