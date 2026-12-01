import React, { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';
import { PlaceholderArt } from './PlaceholderArt';
import { ResourceList } from './ResourceList';

export function ProjectModal({ project, categoryLabel, resources = [], t, lang, onClose }) {
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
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
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="modal-dialog modal-dialog--wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-header">
          <div>
            <div className="project-meta">
              <span className="badge badge--placeholder">{categoryLabel}</span>
              <span className="badge badge--neutral">{project.milestone}</span>
            </div>
            <h3 id="project-modal-title" className="project-title">
              {project.title[lang]}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={t.projects.modal.close}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-art">
          <PlaceholderArt variant={project.artVariant} label={project.title[lang]} />
        </div>

        {project.tags?.[lang]?.length ? (
          <div className="project-tags modal-tags">
            {project.tags[lang].map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="modal-section">
          <h4>{t.projects.modal.overview}</h4>
          <p>{project.overview[lang]}</p>
        </div>

        <div className="modal-section">
          <h4>{t.projects.modal.methodology}</h4>
          <p>{project.pipeline[lang]}</p>
        </div>

        <div className="modal-section">
          <h4>{t.projects.modal.deliverables}</h4>
          <ul className="modal-list">
            {project.deliverables[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>{t.projects.modal.resources}</h4>
          <ResourceList
            resources={resources}
            lang={lang}
            t={t}
            compact
            emptyMessage={t.projects.modal.noResources}
          />
        </div>

        <p className="modal-note">{t.projects.modal.statusNote}</p>

        <div className="modal-actions">
          <a href="#archive" className="btn btn--primary" onClick={onClose}>
            {t.projects.modal.downloadAction}
          </a>
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            {t.projects.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
