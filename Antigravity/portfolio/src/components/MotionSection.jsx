import React, { useState } from 'react';
import { motionItems } from '../data/portfolioData';

export function MotionSection({ t, lang }) {
  const [selectedId, setSelectedId] = useState(motionItems[0]?.id || null);
  const selectedItem = motionItems.find((item) => item.id === selectedId) || motionItems[0];

  return (
    <section id="motion" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.motion.eyebrow}</span>
          <h2 className="section-title">{t.motion.title}</h2>
          <p className="section-lead">{t.motion.lead}</p>
        </header>

        <div className="motion-stage">
          <div className="motion-canvas" aria-label={t.motion.previewTitle}>
            <svg viewBox="0 0 640 360" width="100%" height="100%" role="img" aria-label={t.motion.previewTitle}>
              <g className="motion-pulse">
                <circle cx="320" cy="180" r="108" stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="1.5" fill="none" />
                <circle cx="320" cy="180" r="72" stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="8 6" fill="none" />
                <circle cx="320" cy="180" r="18" fill="#38bdf8" fillOpacity="0.9" />
              </g>
              <line x1="120" y1="180" x2="520" y2="180" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="1" />
              <text x="320" y="308" textAnchor="middle" fill="#bae6fd" fontSize="13" fontFamily="monospace" letterSpacing="2">
                {selectedItem ? `${selectedItem.ratio} · ${selectedItem.milestone.toUpperCase()}` : '16:9 MOTION REEL SLOT · M5'}
              </text>
            </svg>
          </div>
          <div className="motion-stage-info">
            <div className="motion-stage-badges">
              <span className="badge badge--placeholder">{t.motion.previewBadge}</span>
              <span className="badge badge--unavailable">{t.motion.unavailableBadge}</span>
            </div>
            <h3>{selectedItem ? selectedItem.title[lang] : t.motion.previewTitle}</h3>
            <p>{selectedItem ? selectedItem.description[lang] : t.motion.previewDesc}</p>
            <p className="motion-unavailable-note">{t.motion.unavailableNote}</p>
          </div>
        </div>

        <div className="motion-cards">
          {motionItems.map((item) => {
            const isSelected = selectedItem?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`motion-card motion-card--interactive${isSelected ? ' is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
              >
                <div className="motion-card-top">
                  <span className="badge badge--neutral">{item.milestone}</span>
                  {isSelected ? (
                    <span className="badge badge--placeholder">{t.motion.selectedLabel}</span>
                  ) : null}
                </div>
                <h3>{item.title[lang]}</h3>
                <p>{item.description[lang]}</p>
                <div className="motion-specs">
                  <div>
                    <span>{t.motion.specDuration}</span>
                    <strong>{item.duration}</strong>
                  </div>
                  <div>
                    <span>{t.motion.specRatio}</span>
                    <strong>{item.ratio}</strong>
                  </div>
                  <div>
                    <span>{t.motion.specTool}</span>
                    <strong>{item.pipeline}</strong>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
