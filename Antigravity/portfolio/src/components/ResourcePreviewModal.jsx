import React, { useEffect, useRef, useState } from 'react';
import { formatFileSize, getFileTypeInfo, parseDelimitedText } from '../utils/fileTypes';
import { CloseIcon, DownloadIcon } from './Icons';

export function ResourcePreviewModal({ resource, lang, t, onClose }) {
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const [contentState, setContentState] = useState({
    loading: false,
    error: false,
    text: '',
    csvData: null,
    notebookCells: null
  });

  const typeInfo = getFileTypeInfo(resource.filename, resource.extension);
  const formattedSize = formatFileSize(resource.sizeBytes, resource.sizeLabel);
  const titleText =
    typeof resource.title === 'string'
      ? resource.title
      : resource.title?.[lang] || resource.title?.en || resource.filename;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';

    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [onClose]);

  useEffect(() => {
    const needsFetch =
      typeInfo.previewMode === 'text' ||
      typeInfo.previewMode === 'csv' ||
      typeInfo.previewMode === 'notebook';

    if (!needsFetch || !resource.url) {
      setContentState({
        loading: false,
        error: false,
        text: '',
        csvData: null,
        notebookCells: null
      });
      return undefined;
    }

    let cancelled = false;
    setContentState({
      loading: true,
      error: false,
      text: '',
      csvData: null,
      notebookCells: null
    });

    fetch(resource.url)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load resource');
        return res.text();
      })
      .then((raw) => {
        if (cancelled) return;
        if (typeInfo.previewMode === 'csv') {
          const delimiter = typeInfo.extension === 'tsv' ? '\t' : ',';
          setContentState({
            loading: false,
            error: false,
            text: raw,
            csvData: parseDelimitedText(raw, delimiter),
            notebookCells: null
          });
          return;
        }
        if (typeInfo.previewMode === 'notebook') {
          try {
            const nb = JSON.parse(raw);
            const cells = Array.isArray(nb.cells)
              ? nb.cells.slice(0, 40).map((cell, idx) => ({
                  id: idx,
                  cellType: cell.cell_type || 'code',
                  source: Array.isArray(cell.source) ? cell.source.join('') : String(cell.source || '')
                }))
              : null;
            setContentState({
              loading: false,
              error: false,
              text: raw,
              csvData: null,
              notebookCells: cells
            });
          } catch {
            setContentState({
              loading: false,
              error: false,
              text: raw,
              csvData: null,
              notebookCells: null
            });
          }
          return;
        }
        setContentState({
          loading: false,
          error: false,
          text: raw,
          csvData: null,
          notebookCells: null
        });
      })
      .catch(() => {
        if (!cancelled) {
          setContentState({
            loading: false,
            error: true,
            text: '',
            csvData: null,
            notebookCells: null
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [resource.url, typeInfo.extension, typeInfo.previewMode]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal-dialog modal-dialog--wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resource-preview-title"
      >
        <div className="modal-header">
          <div>
            <div className="project-meta">
              <span className="archive-format">{typeInfo.extUpper}</span>
              {formattedSize ? <span className="badge badge--neutral">{formattedSize}</span> : null}
              {resource.updatedAt ? (
                <span className="badge badge--neutral">{resource.updatedAt}</span>
              ) : null}
            </div>
            <h3 id="resource-preview-title" className="project-title">
              {titleText}
            </h3>
            <code className="resource-filename">{resource.filename}</code>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={t.resources.closePreview}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="preview-stage">
          {typeInfo.previewMode === 'iframe' && resource.url ? (
            <iframe
              src={resource.url}
              title={titleText}
              className="preview-iframe"
            />
          ) : null}

          {typeInfo.previewMode === 'image' && resource.url ? (
            <img src={resource.url} alt={titleText} className="preview-image" />
          ) : null}

          {typeInfo.previewMode === 'video' && resource.url ? (
            <video src={resource.url} controls playsInline className="preview-video">
              {t.resources.previewError}
            </video>
          ) : null}

          {typeInfo.previewMode === 'audio' && resource.url ? (
            <div className="preview-audio-box">
              <p>{resource.filename}</p>
              <audio src={resource.url} controls className="preview-audio">
                {t.resources.previewError}
              </audio>
            </div>
          ) : null}

          {(typeInfo.previewMode === 'text' ||
            typeInfo.previewMode === 'csv' ||
            typeInfo.previewMode === 'notebook') && (
            <>
              {contentState.loading ? (
                <p className="preview-status">{t.resources.loadingPreview}</p>
              ) : contentState.error ? (
                <p className="preview-status">{t.resources.previewError}</p>
              ) : typeInfo.previewMode === 'csv' && contentState.csvData ? (
                <div className="preview-table-wrap">
                  <table className="preview-table">
                    <thead>
                      <tr>
                        {contentState.csvData.headers.map((header, idx) => (
                          <th key={`${header}-${idx}`}>{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {contentState.csvData.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {contentState.csvData.headers.map((_, cIdx) => (
                            <td key={cIdx}>{row[cIdx] ?? ''}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {contentState.csvData.truncated ? (
                    <p className="preview-truncated">
                      {t.resources.csvTruncated} ({contentState.csvData.totalRows})
                    </p>
                  ) : null}
                </div>
              ) : typeInfo.previewMode === 'notebook' && contentState.notebookCells ? (
                <div className="preview-notebook">
                  {contentState.notebookCells.map((cell) => (
                    <div key={cell.id} className={`nb-cell nb-cell--${cell.cellType}`}>
                      <span className="nb-cell-type">{cell.cellType}</span>
                      <pre>{cell.source}</pre>
                    </div>
                  ))}
                </div>
              ) : (
                <pre className="preview-code">{contentState.text}</pre>
              )}
            </>
          )}

          {typeInfo.previewMode === 'download-only' ? (
            <div className="preview-fallback-box">
              <p>{t.resources.downloadRequiredExplain}</p>
            </div>
          ) : null}
        </div>

        <div className="modal-actions">
          {resource.url ? (
            <a
              href={resource.url}
              download={resource.filename}
              className="btn btn--primary"
            >
              <DownloadIcon />
              <span>{t.resources.downloadBtn}</span>
            </a>
          ) : null}
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            {t.resources.closePreview}
          </button>
        </div>
      </div>
    </div>
  );
}
