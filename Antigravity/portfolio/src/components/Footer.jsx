import React from 'react';
import { siteConfig } from '../data/siteConfig';

export function Footer({ t, lang }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{siteConfig.studentPlaceholder.name[lang]}</strong> · {t.footer.builtWith}
        </div>
        <div>{t.footer.placeholderReminder}</div>
      </div>
    </footer>
  );
}
