import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { roadmapMilestones } from '../data/portfolioData';

export function About({ t, lang }) {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.about.eyebrow}</span>
          <h2 className="section-title">{t.about.title}</h2>
          <p className="section-lead">{t.about.lead}</p>
        </header>

        <div className="about-grid">
          <article className="card">
            <span className="badge badge--placeholder">{t.about.profileTitle}</span>
            <dl className="profile-list">
              {t.about.profileFields.map((field) => (
                <div key={field.valueKey} className="profile-row">
                  <dt>{field.label}</dt>
                  <dd>{siteConfig.studentPlaceholder[field.valueKey][lang]}</dd>
                </div>
              ))}
            </dl>
            <p className="about-bio">{t.about.bio}</p>
          </article>

          <div>
            <h3 className="sr-only">{t.about.focusTitle}</h3>
            <div className="disciplines-grid">
              {t.about.disciplines.map((item) => (
                <article key={item.title} className="discipline-card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="roadmap-block">
          <div className="roadmap-header">
            <h3>{t.about.roadmapTitle}</h3>
            <p>{t.about.roadmapSubtitle}</p>
          </div>
          <div className="roadmap-grid">
            {roadmapMilestones.map((step) => (
              <article
                key={step.id}
                className={`roadmap-step${step.status === 'current' ? ' is-current' : ''}`}
              >
                <div className="roadmap-step-top">
                  <span className="roadmap-id">{step.id}</span>
                  <span
                    className={`badge ${
                      step.status === 'current' ? 'badge--ready' : 'badge--neutral'
                    }`}
                  >
                    {step.status === 'current'
                      ? lang === 'ko'
                        ? '진행 완료(M1)'
                        : 'Active (M1)'
                      : lang === 'ko'
                        ? '예정'
                        : 'Planned'}
                  </span>
                </div>
                <h4>{step.title[lang]}</h4>
                <p>{step.detail[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
