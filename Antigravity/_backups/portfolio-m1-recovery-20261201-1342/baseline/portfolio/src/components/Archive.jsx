import React from 'react';
import { archiveFiles } from '../data/portfolioData';
import { CheckIcon, DownloadIcon } from './Icons';

export function Archive({ t, lang }) {
  return (
    <section id="archive" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.archive.eyebrow}</span>
          <h2 className="section-title">{t.archive.title}</h2>
          <p className="section-lead">{t.archive.lead}</p>
        </header>

        <div className="archive-layout">
          <div className="archive-list">
            {archiveFiles.map((file) => (
              <article key={file.id} className="archive-item">
                <div className="archive-item-info">
                  <div className="archive-item-top">
                    <span className="archive-format">{file.format}</span>
                    <span
                      className={`badge ${
                        file.available ? 'badge--ready' : 'badge--neutral'
                      }`}
                    >
                      {file.available ? t.archive.availableBadge : t.archive.upcomingBadge}
                    </span>
                    <span className="badge badge--neutral">{file.milestone}</span>
                  </div>
                  <h3>{file.title[lang]}</h3>
                  <p>{file.description[lang]}</p>
                </div>

                {file.available && file.href ? (
                  <a
                    href={file.href}
                    download={file.filename}
                    className="btn btn--secondary"
                  >
                    <DownloadIcon />
                    <span>
                      {t.archive.downloadBtn} ({file.size})
                    </span>
                  </a>
                ) : (
                  <button type="button" className="btn btn--secondary" disabled aria-disabled="true">
                    <span>{t.archive.upcomingBadge}</span>
                  </button>
                )}
              </article>
            ))}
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
            <a href="#about" className="btn btn--primary">
              {t.archive.ebookBtn}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
