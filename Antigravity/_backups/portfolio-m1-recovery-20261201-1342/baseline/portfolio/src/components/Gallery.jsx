import React from 'react';
import { galleryItems } from '../data/portfolioData';
import { PlaceholderArt } from './PlaceholderArt';

export function Gallery({ t, lang }) {
  return (
    <section id="gallery" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.gallery.eyebrow}</span>
          <h2 className="section-title">{t.gallery.title}</h2>
          <p className="section-lead">{t.gallery.lead}</p>
        </header>

        <div className="gallery-grid">
          {galleryItems.map((plate, index) => (
            <figure key={plate.id} className="gallery-card">
              <div className="gallery-visual">
                <PlaceholderArt variant={plate.variant} label={plate.title[lang]} />
              </div>
              <figcaption className="gallery-caption">
                <div className="project-meta">
                  <span className="badge badge--placeholder">{plate.milestone}</span>
                  <span className="badge badge--neutral">
                    {t.gallery.inspectPlate} 0{index + 1}
                  </span>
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
      </div>
    </section>
  );
}
