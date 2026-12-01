import React from 'react';
import { siteConfig } from './data/siteConfig';
import { useTheme } from './hooks/useTheme';
import { useLanguage } from './hooks/useLanguage';
import { useAmbientMusic } from './hooks/useAmbientMusic';
import { useScrollSpy } from './hooks/useScrollSpy';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Research } from './components/Research';
import { MotionSection } from './components/MotionSection';
import { Gallery } from './components/Gallery';
import { Archive } from './components/Archive';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage, t } = useLanguage();
  const { musicEnabled, musicStatus, toggleMusic, toggleBtnRef } = useAmbientMusic(
    siteConfig.backgroundAudioSrc
  );
  const activeSection = useScrollSpy(siteConfig.sections);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.meta.skipToContent}
      </a>

      <Header
        t={t}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
        musicEnabled={musicEnabled}
        musicStatus={musicStatus}
        onToggleMusic={toggleMusic}
        musicToggleRef={toggleBtnRef}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero t={t} />
        <About t={t} lang={lang} />
        <Projects t={t} lang={lang} />
        <Research t={t} lang={lang} />
        <MotionSection t={t} lang={lang} />
        <Gallery t={t} lang={lang} />
        <Archive t={t} lang={lang} />
        <Contact t={t} />
      </main>

      <Footer t={t} lang={lang} />
    </>
  );
}
