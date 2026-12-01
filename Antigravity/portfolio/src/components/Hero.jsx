import React from 'react';
import { ArrowRightIcon } from './Icons';
import { PlaceholderArt } from './PlaceholderArt';

export function Hero({ t }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="reveal">
          <span className="badge badge--placeholder">{t.hero.badge}</span>
          <h1 className="hero-title">
            {t.hero.titleLine1}
            <br />
            <span className="hero-title-accent">{t.hero.titleLine2}</span>
          </h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <p className="hero-notice">{t.hero.placeholderNote}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn--primary">
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRightIcon />
            </a>
            <a href="#archive" className="btn btn--secondary">
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>
        </div>

        <aside className="hero-panel reveal" aria-label={t.hero.cardTitle}>
          <div className="hero-art-frame">
            <PlaceholderArt variant="horizon" label={t.hero.cardTitle} />
          </div>
          <div className="hero-panel-header">
            <h2>{t.hero.cardTitle}</h2>
            <p>{t.hero.cardSubtitle}</p>
          </div>
          <div className="hero-metrics">
            {t.hero.metrics.map((metric) => (
              <div key={metric.label} className="hero-metric">
                <span className="hero-metric-label">{metric.label}</span>
                <span className="hero-metric-value">{metric.value}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
