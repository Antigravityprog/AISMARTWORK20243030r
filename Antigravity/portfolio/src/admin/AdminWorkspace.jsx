import React, { useMemo, useRef, useState } from 'react';
import { portfolioProjects } from '../data/portfolioData';
import { supabaseBoundarySpec } from '../integrations/storageBoundary';
import { getFileTypeInfo } from '../utils/fileTypes';
import { ResourceList } from '../components/ResourceList';
import {
  ArrowRightIcon,
  CloseIcon,
  DownloadIcon,
  FolderIcon,
  GlobeIcon,
  LockIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  UploadIcon
} from '../components/Icons';

const DEFAULT_FOLDERS = [
  'documentation/m1',
  'datasets/templates',
  'research/templates',
  'research/reports',
  'media/m4-gallery',
  'motion/m5-reels',
  'ebook/m6-assets',
  'private/working-notes'
];

const EMPTY_FORM = {
  titleEn: '',
  titleKo: '',
  descEn: '',
  descKo: '',
  folder: 'research/reports',
  category: 'Academic',
  milestone: 'M2 / M3',
  updatedAt: new Date().toISOString().slice(0, 10),
  visibility: 'private',
  projectIds: []
};

export function AdminWorkspace({
  t,
  lang,
  onToggleLanguage,
  theme,
  onToggleTheme,
  resources,
  addResource,
  updateResource,
  replaceResourceFile,
  deleteResource,
  resetCatalog,
  onExitAdmin
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [selectedFile, setSelectedFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [folderFilter, setFolderFilter] = useState('all');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [groupFilter, setGroupFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [statusMessage, setStatusMessage] = useState('');
  const [dragOver, setDragOver] = useState(false);

  const fileInputRef = useRef(null);
  const replaceInputRef = useRef(null);
  const replaceTargetIdRef = useRef(null);

  const folders = useMemo(() => {
    const set = new Set(DEFAULT_FOLDERS);
    resources.forEach((r) => {
      if (r.folder) set.add(r.folder);
    });
    return Array.from(set).sort();
  }, [resources]);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = resources.filter((item) => {
      if (folderFilter !== 'all') {
        const folder = item.folder || '';
        if (folder !== folderFilter && !folder.startsWith(`${folderFilter}/`)) {
          return false;
        }
      }
      if (visibilityFilter !== 'all' && item.visibility !== visibilityFilter) {
        return false;
      }
      if (groupFilter !== 'all') {
        const info = getFileTypeInfo(item.filename, item.extension);
        if (info.group !== groupFilter) return false;
      }
      if (!q) return true;
      const titleEn = (item.title?.en || '').toLowerCase();
      const titleKo = (item.title?.ko || '').toLowerCase();
      const descEn = (item.description?.en || '').toLowerCase();
      const descKo = (item.description?.ko || '').toLowerCase();
      const fname = (item.filename || '').toLowerCase();
      const folder = (item.folder || '').toLowerCase();
      return (
        titleEn.includes(q) ||
        titleKo.includes(q) ||
        descEn.includes(q) ||
        descKo.includes(q) ||
        fname.includes(q) ||
        folder.includes(q)
      );
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'title') {
        const ta = a.title?.[lang] || a.title?.en || a.filename || '';
        const tb = b.title?.[lang] || b.title?.en || b.filename || '';
        return ta.localeCompare(tb);
      }
      if (sortBy === 'type') {
        return (a.extension || '').localeCompare(b.extension || '');
      }
      if (sortBy === 'size') {
        return (b.sizeBytes || 0) - (a.sizeBytes || 0);
      }
      // newest
      return (b.updatedAt || '').localeCompare(a.updatedAt || '');
    });
    return sorted;
  }, [resources, folderFilter, visibilityFilter, groupFilter, searchQuery, sortBy, lang]);

  const counts = useMemo(() => {
    const publicCount = resources.filter((r) => r.visibility === 'public').length;
    const privateCount = resources.filter((r) => r.visibility === 'private').length;
    return { total: resources.length, publicCount, privateCount };
  }, [resources]);

  const handleFilePick = (file) => {
    if (!file) return;
    setSelectedFile(file);
    setForm((prev) => ({
      ...prev,
      titleEn: prev.titleEn || file.name.replace(/\.[^.]+$/, ''),
      titleKo: prev.titleKo || file.name.replace(/\.[^.]+$/, '')
    }));
  };

  const handleToggleProject = (projectId) => {
    setForm((prev) => {
      const exists = prev.projectIds.includes(projectId);
      return {
        ...prev,
        projectIds: exists
          ? prev.projectIds.filter((id) => id !== projectId)
          : [...prev.projectIds, projectId]
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (editingId) {
      updateResource(editingId, {
        title: {
          en: form.titleEn.trim() || 'Untitled Resource',
          ko: form.titleKo.trim() || form.titleEn.trim() || '제목 없음'
        },
        description: {
          en: form.descEn.trim(),
          ko: form.descKo.trim() || form.descEn.trim()
        },
        folder: form.folder.trim() || 'general',
        category: form.category,
        milestone: form.milestone.trim(),
        updatedAt: form.updatedAt || null,
        visibility: form.visibility,
        projectIds: form.projectIds
      });
      setEditingId(null);
      setForm(EMPTY_FORM);
      setSelectedFile(null);
      setStatusMessage(t.admin.savedNotice);
      return;
    }

    if (!selectedFile && !form.titleEn.trim()) {
      setStatusMessage(t.admin.requireFileOrTitle);
      return;
    }

    addResource(
      {
        ...form,
        filename: selectedFile ? selectedFile.name : `${form.titleEn.trim().toLowerCase().replace(/\s+/g, '-')}.pending`
      },
      selectedFile
    );
    setForm(EMPTY_FORM);
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setStatusMessage(t.admin.addedNotice);
  };

  const startEdit = (resource) => {
    setEditingId(resource.id);
    setSelectedFile(null);
    setForm({
      titleEn: resource.title?.en || '',
      titleKo: resource.title?.ko || '',
      descEn: resource.description?.en || '',
      descKo: resource.description?.ko || '',
      folder: resource.folder || 'general',
      category: resource.category || 'Documentation',
      milestone: resource.milestone || '',
      updatedAt: resource.updatedAt || '',
      visibility: resource.visibility || 'private',
      projectIds: Array.isArray(resource.projectIds) ? resource.projectIds : []
    });
    setStatusMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setSelectedFile(null);
  };

  const handleDelete = (resource) => {
    const name = resource.title?.[lang] || resource.filename;
    if (window.confirm(`${t.admin.confirmDelete} "${name}"?`)) {
      deleteResource(resource.id);
      if (editingId === resource.id) cancelEdit();
      setStatusMessage(t.admin.deletedNotice);
    }
  };

  const triggerReplaceFile = (id) => {
    replaceTargetIdRef.current = id;
    if (replaceInputRef.current) {
      replaceInputRef.current.value = '';
      replaceInputRef.current.click();
    }
  };

  const handleExportManifest = () => {
    const sanitized = resources.map((item) => ({
      ...item,
      url: item.sourceType === 'session' ? null : item.url
    }));
    const blob = new Blob([JSON.stringify(sanitized, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-resource-manifest.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-shell">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>{t.admin.headerTitle}</span>
          </div>

          <div className="header-controls">
            <button
              type="button"
              className="control-pill"
              onClick={onToggleLanguage}
              aria-label={t.controls.languageLabel}
            >
              <GlobeIcon />
              <span>{lang === 'en' ? 'EN · KO' : 'KO · EN'}</span>
            </button>
            <button
              type="button"
              className="control-pill control-pill--icon"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? t.controls.themeToDark : t.controls.themeToLight}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <button type="button" className="btn btn--secondary btn--sm" onClick={onExitAdmin}>
              <span>{t.admin.backToPublic}</span>
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </header>

      <main className="container admin-main">
        <section className="admin-banner" aria-label={t.admin.boundaryTitle}>
          <div className="admin-banner-head">
            <span className="badge badge--placeholder">{t.admin.modeBadge}</span>
            <span className="badge badge--neutral">
              <LockIcon size={12} />
              <span>{t.admin.authNotConnected}</span>
            </span>
          </div>
          <h1>{t.admin.pageTitle}</h1>
          <p>{t.admin.boundaryNotice}</p>
          <div className="admin-boundary-details">
            <div>
              <strong>{t.admin.envVarsLabel}:</strong>{' '}
              <code>{supabaseBoundarySpec.requiredEnvVars.join(', ')}</code>
            </div>
            <div>
              <strong>{t.admin.publicFilterLabel}:</strong>{' '}
              <span>{t.admin.publicFilterRule}</span>
            </div>
          </div>
        </section>

        <div className="admin-stats-row">
          <div className="admin-stat-card">
            <span>{t.admin.statTotal}</span>
            <strong>{counts.total}</strong>
          </div>
          <div className="admin-stat-card">
            <span>{t.admin.statPublic}</span>
            <strong>{counts.publicCount}</strong>
          </div>
          <div className="admin-stat-card">
            <span>{t.admin.statPrivate}</span>
            <strong>{counts.privateCount}</strong>
          </div>
        </div>

        <div className="admin-grid">
          <section className="admin-panel" aria-label={editingId ? t.admin.editHeading : t.admin.uploadHeading}>
            <div className="admin-panel-header">
              <h2>{editingId ? t.admin.editHeading : t.admin.uploadHeading}</h2>
              {editingId ? (
                <button type="button" className="btn btn--ghost btn--sm" onClick={cancelEdit}>
                  <CloseIcon size={14} />
                  <span>{t.admin.cancelEdit}</span>
                </button>
              ) : null}
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
              {!editingId ? (
                <div
                  className={`admin-dropzone${dragOver ? ' is-drag-over' : ''}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    if (e.dataTransfer.files?.[0]) {
                      handleFilePick(e.dataTransfer.files[0]);
                    }
                  }}
                >
                  <UploadIcon size={22} />
                  <p>{selectedFile ? selectedFile.name : t.admin.dropzoneText}</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    id="admin-file-input"
                    className="sr-only"
                    onChange={(e) => handleFilePick(e.target.files?.[0])}
                  />
                  <label htmlFor="admin-file-input" className="btn btn--secondary btn--sm">
                    {t.admin.chooseFileBtn}
                  </label>
                </div>
              ) : (
                <div className="admin-replace-row">
                  <span>{t.admin.replaceHint}</span>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => triggerReplaceFile(editingId)}
                  >
                    <UploadIcon size={14} />
                    <span>{t.admin.replaceFileBtn}</span>
                  </button>
                </div>
              )}

              <div className="admin-form-row">
                <label className="admin-field">
                  <span>{t.admin.fieldTitleEn}</span>
                  <input
                    type="text"
                    value={form.titleEn}
                    onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                    placeholder="e.g. M3 Statistical Findings Report"
                  />
                </label>
                <label className="admin-field">
                  <span>{t.admin.fieldTitleKo}</span>
                  <input
                    type="text"
                    value={form.titleKo}
                    onChange={(e) => setForm({ ...form, titleKo: e.target.value })}
                    placeholder="예: M3 통계 분석 결과 보고서"
                  />
                </label>
              </div>

              <div className="admin-form-row">
                <label className="admin-field">
                  <span>{t.admin.fieldDescEn}</span>
                  <textarea
                    rows={2}
                    value={form.descEn}
                    onChange={(e) => setForm({ ...form, descEn: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>{t.admin.fieldDescKo}</span>
                  <textarea
                    rows={2}
                    value={form.descKo}
                    onChange={(e) => setForm({ ...form, descKo: e.target.value })}
                  />
                </label>
              </div>

              <div className="admin-form-row">
                <label className="admin-field">
                  <span>{t.admin.fieldFolder}</span>
                  <input
                    type="text"
                    list="admin-folder-suggestions"
                    value={form.folder}
                    onChange={(e) => setForm({ ...form, folder: e.target.value })}
                    placeholder="research/reports"
                  />
                  <datalist id="admin-folder-suggestions">
                    {folders.map((f) => (
                      <option key={f} value={f} />
                    ))}
                  </datalist>
                </label>

                <label className="admin-field">
                  <span>{t.admin.fieldCategory}</span>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="Documentation">Documentation</option>
                    <option value="Data Analysis">Data Analysis</option>
                    <option value="Academic">Academic</option>
                    <option value="Visual Design">Visual Design</option>
                    <option value="Motion">Motion</option>
                    <option value="Interactive Ebook">Interactive Ebook</option>
                  </select>
                </label>
              </div>

              <div className="admin-form-row">
                <label className="admin-field">
                  <span>{t.admin.fieldDate}</span>
                  <input
                    type="date"
                    value={form.updatedAt}
                    onChange={(e) => setForm({ ...form, updatedAt: e.target.value })}
                  />
                </label>

                <label className="admin-field">
                  <span>{t.admin.fieldVisibility}</span>
                  <select
                    value={form.visibility}
                    onChange={(e) => setForm({ ...form, visibility: e.target.value })}
                  >
                    <option value="private">{t.resources.visibilityPrivate}</option>
                    <option value="public">{t.resources.visibilityPublic}</option>
                  </select>
                </label>
              </div>

              <fieldset className="admin-fieldset">
                <legend>{t.admin.fieldProjects}</legend>
                <div className="admin-project-checks">
                  {portfolioProjects.map((proj) => (
                    <label key={proj.id} className="admin-check-pill">
                      <input
                        type="checkbox"
                        checked={form.projectIds.includes(proj.id)}
                        onChange={() => handleToggleProject(proj.id)}
                      />
                      <span>{proj.title[lang]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {statusMessage ? (
                <p className="admin-status-msg" role="status">
                  {statusMessage}
                </p>
              ) : null}

              <div className="admin-form-actions">
                <button type="submit" className="btn btn--primary">
                  {editingId ? t.admin.saveChangesBtn : t.admin.addResourceBtn}
                </button>
              </div>
            </form>
          </section>

          <section className="admin-panel" aria-label={t.admin.catalogHeading}>
            <div className="admin-panel-header">
              <h2>{t.admin.catalogHeading}</h2>
              <div className="admin-utility-btns">
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={handleExportManifest}
                >
                  <DownloadIcon size={14} />
                  <span>{t.admin.exportManifestBtn}</span>
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => {
                    resetCatalog();
                    cancelEdit();
                    setStatusMessage(t.admin.resetNotice);
                  }}
                >
                  {t.admin.resetCatalogBtn}
                </button>
              </div>
            </div>

            <div className="archive-controls">
              <label className="search-input-wrap">
                <SearchIcon />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.archive.searchPlaceholder}
                  aria-label={t.archive.searchPlaceholder}
                />
              </label>

              <select
                value={visibilityFilter}
                onChange={(e) => setVisibilityFilter(e.target.value)}
                aria-label={t.admin.filterVisibility}
              >
                <option value="all">{t.admin.allVisibility}</option>
                <option value="public">{t.resources.visibilityPublic}</option>
                <option value="private">{t.resources.visibilityPrivate}</option>
              </select>

              <select
                value={groupFilter}
                onChange={(e) => setGroupFilter(e.target.value)}
                aria-label={t.archive.typeFilterLabel}
              >
                <option value="all">{t.archive.allTypes}</option>
                <option value="document">{t.archive.typeDocs}</option>
                <option value="data">{t.archive.typeData}</option>
                <option value="presentation">{t.archive.typeSlides}</option>
                <option value="image">{t.archive.typeImages}</option>
                <option value="video">{t.archive.typeVideo}</option>
                <option value="audio">{t.archive.typeAudio}</option>
                <option value="code">{t.archive.typeCode}</option>
                <option value="archive">{t.archive.typeArchives}</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label={t.archive.sortLabel}
              >
                <option value="newest">{t.archive.sortNewest}</option>
                <option value="title">{t.archive.sortTitle}</option>
                <option value="type">{t.archive.sortType}</option>
                <option value="size">{t.archive.sortSize}</option>
              </select>
            </div>

            <div className="folder-filter-bar" role="group" aria-label={t.admin.folderFilterLabel}>
              <button
                type="button"
                className={`filter-pill${folderFilter === 'all' ? ' is-active' : ''}`}
                onClick={() => setFolderFilter('all')}
              >
                {t.archive.allFolders}
              </button>
              {folders.map((folder) => (
                <button
                  key={folder}
                  type="button"
                  className={`filter-pill${folderFilter === folder ? ' is-active' : ''}`}
                  onClick={() => setFolderFilter(folder)}
                >
                  <FolderIcon size={13} />
                  <span>{folder}</span>
                </button>
              ))}
            </div>

            <ResourceList
              resources={filteredResources}
              lang={lang}
              t={t}
              showVisibility
              emptyMessage={t.archive.emptyState}
              adminActions={{
                onEdit: startEdit,
                onDelete: handleDelete
              }}
            />
          </section>
        </div>
      </main>

      <input
        ref={replaceInputRef}
        type="file"
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file && replaceTargetIdRef.current) {
            replaceResourceFile(replaceTargetIdRef.current, file);
            setStatusMessage(t.admin.replacedNotice);
          }
        }}
      />
    </div>
  );
}
