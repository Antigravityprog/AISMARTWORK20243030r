import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { ArrowRightIcon, CheckIcon } from './Icons';

export function Contact({ t }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(siteConfig.studentPlaceholder.email);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback safely if clipboard API is restricted
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.contact.eyebrow}</span>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-lead">{t.contact.lead}</p>
        </header>

        <div className="contact-box">
          <div>
            <span className="badge badge--placeholder">{t.contact.emailLabel}</span>
            <p className="contact-email-value">{siteConfig.studentPlaceholder.email}</p>
            <div className="contact-actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleCopyEmail}
              >
                {copied ? <CheckIcon /> : null}
                <span>{copied ? t.contact.copiedBtn : t.contact.copyBtn}</span>
              </button>
              <a
                href={`mailto:${siteConfig.studentPlaceholder.email}`}
                className="btn btn--secondary"
              >
                {t.contact.mailtoBtn}
              </a>
            </div>
            <p className="contact-notice">{t.contact.notice}</p>
          </div>

          <div>
            <span className="badge badge--neutral">{t.contact.linksLabel}</span>
            <div className="contact-links-grid">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <span>GitHub (Placeholder)</span>
                <ArrowRightIcon />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <span>LinkedIn (Placeholder)</span>
                <ArrowRightIcon />
              </a>
              <a href={siteConfig.links.scholar} className="contact-link-item">
                <span>Research Briefs (#research)</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
