import React, { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';
import { PlaceholderArt } from './PlaceholderArt';

export function ProjectModal({ project, categoryLabel, t, lang, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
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
        className="modal-dialog"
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

        <p className="modal-note">{t.projects.modal.statusNote}</p>

        <div className="modal-actions">
          <a
            href="#archive"
            className="btn btn--primary"
            onClick={onClose}
          >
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
