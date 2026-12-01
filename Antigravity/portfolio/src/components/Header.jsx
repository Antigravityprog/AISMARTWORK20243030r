import React, { useState, useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import { CloseIcon, GlobeIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

export function Header({
  t,
  lang,
  onToggleLanguage,
  theme,
  onToggleTheme,
  musicEnabled,
  musicStatus,
  onToggleMusic,
  musicToggleRef,
  activeSection
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1020) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const navItems = siteConfig.sections.map((id) => ({
    id,
    label: t.nav[id]
  }));

  const musicLabel = !musicEnabled
    ? t.controls.musicOff
    : musicStatus === 'awaiting-interaction'
      ? t.controls.musicWaiting
      : t.controls.musicOn;

  const musicStateClass = !musicEnabled
    ? ''
    : musicStatus === 'awaiting-interaction'
      ? 'is-waiting'
      : 'is-playing';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-dot" aria-hidden="true" />
          <span>{siteConfig.brandMark}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
              aria-current={activeSection === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          <button
            ref={musicToggleRef}
            type="button"
            className={`control-pill control-pill--music ${musicStateClass}`}
            onClick={onToggleMusic}
            aria-pressed={musicEnabled}
            aria-label={t.controls.musicToggleAria}
            title={
              musicStatus === 'awaiting-interaction' && musicEnabled
                ? t.controls.musicWaitingTitle
                : musicLabel
            }
          >
            <span className="music-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{musicLabel}</span>
          </button>

          <button
            type="button"
            className="control-pill"
            onClick={onToggleLanguage}
            aria-label={t.controls.languageLabel}
            title={t.controls.languageLabel}
          >
            <GlobeIcon />
            <span>{lang === 'en' ? 'EN · KO' : 'KO · EN'}</span>
          </button>

          <button
            type="button"
            className="control-pill control-pill--icon"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? t.controls.themeToDark : t.controls.themeToLight}
            title={theme === 'light' ? t.controls.themeToDark : t.controls.themeToLight}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            className="control-pill control-pill--icon menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
