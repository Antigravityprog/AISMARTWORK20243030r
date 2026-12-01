import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { ArrowRightIcon, CheckIcon } from './Icons';

export function Contact({ t }) {
  const [copyState, setCopyState] = useState('idle'); // 'idle' | 'copied' | 'failed'

  const handleCopyEmail = async () => {
    const email = siteConfig.studentPlaceholder.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        setCopyState('copied');
        setTimeout(() => setCopyState('idle'), 2400);
        return;
      }
      // Fallback for non-HTTPS local preview contexts
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopyState(ok ? 'copied' : 'failed');
      setTimeout(() => setCopyState('idle'), 2600);
    } catch {
      setCopyState('failed');
      setTimeout(() => setCopyState('idle'), 2600);
    }
  };

  const externalProfiles = [siteConfig.links.github, siteConfig.links.linkedin];
  const scholarLink = siteConfig.links.scholar;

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
                {copyState === 'copied' ? <CheckIcon /> : null}
                <span>
                  {copyState === 'copied'
                    ? t.contact.copiedBtn
                    : copyState === 'failed'
                      ? t.contact.copyFailedBtn
                      : t.contact.copyBtn}
                </span>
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
              {externalProfiles.map((profile) =>
                profile.configured && profile.url ? (
                  <a
                    key={profile.label}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-item"
                  >
                    <span>{profile.label}</span>
                    <ArrowRightIcon />
                  </a>
                ) : (
                  <div
                    key={profile.label}
                    className="contact-link-item is-unconfigured"
                    aria-disabled="true"
                  >
                    <span>{profile.label}</span>
                    <span className="badge badge--neutral">{t.contact.unconfiguredTag}</span>
                  </div>
                )
              )}

              <a href={scholarLink.url} className="contact-link-item">
                <span>{scholarLink.label}</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
