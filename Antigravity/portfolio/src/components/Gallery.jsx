import React, { useEffect, useRef, useState } from 'react';
import { galleryItems } from '../data/portfolioData';
import { CloseIcon, EyeIcon } from './Icons';
import { PlaceholderArt } from './PlaceholderArt';

export function Gallery({ t, lang }) {
  const [activePlate, setActivePlate] = useState(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!activePlate) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeBtnRef.current) closeBtnRef.current.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActivePlate(null);
        if (triggerRef.current) triggerRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePlate]);

  const handleClose = () => {
    setActivePlate(null);
    if (triggerRef.current) triggerRef.current.focus();
  };

  return (
    <section id="gallery" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.gallery.eyebrow}</span>
          <h2 className="section-title">{t.gallery.title}</h2>
          <p className="section-lead">{t.gallery.lead}</p>
        </header>

        {galleryItems.length === 0 ? (
          <p className="resource-empty">{t.gallery.emptyState}</p>
        ) : (
          <div className="gallery-grid">
            {galleryItems.map((plate, index) => (
              <figure key={plate.id} className="gallery-card">
                <div className="gallery-visual">
                  <PlaceholderArt variant={plate.variant} label={plate.title[lang]} />
                </div>
                <figcaption className="gallery-caption">
                  <div className="gallery-caption-top">
                    <div className="project-meta">
                      <span className="badge badge--placeholder">{plate.milestone}</span>
                      <span className="badge badge--neutral">
                        {t.gallery.inspectPlate} 0{index + 1}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={(e) => {
                        triggerRef.current = e.currentTarget;
                        setActivePlate({ ...plate, index: index + 1 });
                      }}
                    >
                      <EyeIcon size={14} />
                      <span>{t.gallery.inspectBtn}</span>
                    </button>
                  </div>
                  <h3>{plate.title[lang]}</h3>
                  <p>
                    <strong className="sr-only">{t.gallery.promptLabel}: </strong>
                    {plate.direction[lang]}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {activePlate ? (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <div
            className="modal-dialog modal-dialog--wide"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <div className="modal-header">
              <div>
                <div className="project-meta">
                  <span className="badge badge--placeholder">{activePlate.milestone}</span>
                  <span className="badge badge--neutral">
                    {t.gallery.inspectPlate} 0{activePlate.index}
                  </span>
                </div>
                <h3 id="gallery-modal-title" className="project-title">
                  {activePlate.title[lang]}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                onClick={handleClose}
                aria-label={t.gallery.closeModal}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="modal-art modal-art--tall">
              <PlaceholderArt variant={activePlate.variant} label={activePlate.title[lang]} />
            </div>

            <div className="modal-section">
              <h4>{t.gallery.promptLabel}</h4>
              <p>{activePlate.direction[lang]}</p>
            </div>

            <p className="modal-note">{t.gallery.placeholderNotice}</p>

            <div className="modal-actions">
              <button type="button" className="btn btn--secondary" onClick={handleClose}>
                {t.gallery.closeModal}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
