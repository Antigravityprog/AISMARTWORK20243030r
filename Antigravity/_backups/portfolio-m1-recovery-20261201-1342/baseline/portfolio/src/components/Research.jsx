import React from 'react';
import { researchItems } from '../data/portfolioData';
import { DownloadIcon } from './Icons';

export function Research({ t, lang }) {
  return (
    <section id="research" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.research.eyebrow}</span>
          <h2 className="section-title">{t.research.title}</h2>
          <p className="section-lead">{t.research.lead}</p>
        </header>

        <div className="research-grid">
          {researchItems.map((item) => (
            <article key={item.id} className="research-card">
              <span className="badge badge--placeholder">{item.milestone}</span>
              <h3>{item.title[lang]}</h3>
              <dl className="research-dl">
                <div>
                  <dt>{t.research.questionLabel}</dt>
                  <dd>{item.question[lang]}</dd>
                </div>
                <div>
                  <dt>{t.research.datasetLabel}</dt>
                  <dd>{item.dataset[lang]}</dd>
                </div>
                <div>
                  <dt>{t.research.methodLabel}</dt>
                  <dd>{item.methodology[lang]}</dd>
                </div>
                <div>
                  <dt>{t.research.statusLabel}</dt>
                  <dd>{item.status[lang]}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="research-cta-row">
          <a
            href="/downloads/m3-research-brief-template.md"
            download="m3-research-brief-template.md"
            className="btn btn--secondary"
          >
            <DownloadIcon />
            <span>{t.research.briefCta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
