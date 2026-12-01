import React, { useMemo, useState } from 'react';
import { getFileTypeInfo } from '../utils/fileTypes';
import { CheckIcon, FolderIcon, SearchIcon } from './Icons';
import { ResourceList } from './ResourceList';

export function Archive({ t, lang, publicResources = [] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [selectedTypeGroup, setSelectedTypeGroup] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const folders = useMemo(() => {
    const set = new Set();
    publicResources.forEach((item) => {
      if (item.folder) set.add(item.folder);
    });
    return Array.from(set).sort();
  }, [publicResources]);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publicResources.filter((item) => {
      if (selectedFolder !== 'all' && item.folder !== selectedFolder) {
        return false;
      }
      if (selectedTypeGroup !== 'all') {
        const typeInfo = getFileTypeInfo(item.filename, item.extension);
        if (typeInfo.group !== selectedTypeGroup) return false;
      }
      if (!q) return true;
      const title = (item.title?.[lang] || item.title?.en || '').toLowerCase();
      const desc = (item.description?.[lang] || item.description?.en || '').toLowerCase();
      const fname = (item.filename || '').toLowerCase();
      const folder = (item.folder || '').toLowerCase();
      const ext = (item.extension || '').toLowerCase();
      return (
        title.includes(q) ||
        desc.includes(q) ||
        fname.includes(q) ||
        folder.includes(q) ||
        ext.includes(q)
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
      // newest (available items with dates first, then reserved)
      const da = a.updatedAt || '';
      const db = b.updatedAt || '';
      if (da !== db) return db.localeCompare(da);
      return Number(Boolean(b.available)) - Number(Boolean(a.available));
    });
    return sorted;
  }, [publicResources, selectedFolder, selectedTypeGroup, searchQuery, sortBy, lang]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedFolder !== 'all' || selectedTypeGroup !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedFolder('all');
    setSelectedTypeGroup('all');
    setSortBy('newest');
  };

  return (
    <section id="archive" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.archive.eyebrow}</span>
          <h2 className="section-title">{t.archive.title}</h2>
          <p className="section-lead">{t.archive.lead}</p>
        </header>

        <div className="archive-layout">
          <div className="archive-browser">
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
                value={selectedTypeGroup}
                onChange={(e) => setSelectedTypeGroup(e.target.value)}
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

            <div className="archive-folder-row">
              <div
                className="folder-filter-bar"
                role="group"
                aria-label={t.archive.folderLabel}
              >
                <button
                  type="button"
                  className={`filter-pill${selectedFolder === 'all' ? ' is-active' : ''}`}
                  aria-pressed={selectedFolder === 'all'}
                  onClick={() => setSelectedFolder('all')}
                >
                  {t.archive.allFolders}
                </button>
                {folders.map((folder) => (
                  <button
                    key={folder}
                    type="button"
                    className={`filter-pill${selectedFolder === folder ? ' is-active' : ''}`}
                    aria-pressed={selectedFolder === folder}
                    onClick={() => setSelectedFolder(folder)}
                  >
                    <FolderIcon size={13} />
                    <span>{folder}</span>
                  </button>
                ))}
              </div>
              <span className="filter-count" aria-live="polite">
                {filteredResources.length} {t.archive.countSuffix}
              </span>
            </div>

            {filteredResources.length === 0 ? (
              <div className="archive-empty-box">
                <p>{t.archive.emptyState}</p>
                {hasActiveFilters ? (
                  <button type="button" className="btn btn--secondary btn--sm" onClick={resetFilters}>
                    {t.archive.resetFilters}
                  </button>
                ) : null}
              </div>
            ) : (
              <ResourceList resources={filteredResources} lang={lang} t={t} />
            )}
          </div>

          <aside className="ebook-slot-card">
            <span className="badge badge--placeholder">{t.archive.ebookBadge}</span>
            <h3>{t.archive.ebookTitle}</h3>
            <p>{t.archive.ebookDesc}</p>
            <ul className="ebook-spec-list">
              {t.archive.ebookSpecs.map((spec) => (
                <li key={spec}>
                  <CheckIcon />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
            <a href="#projects" className="btn btn--primary">
              {t.archive.ebookBtn}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
