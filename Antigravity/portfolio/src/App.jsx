import React, { useEffect, useState } from 'react';
import { siteConfig } from './data/siteConfig';
import { useTheme } from './hooks/useTheme';
import { useLanguage } from './hooks/useLanguage';
import { useAmbientMusic } from './hooks/useAmbientMusic';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useResourceCatalog } from './hooks/useResourceCatalog';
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
import { AdminWorkspace } from './admin/AdminWorkspace';

function isAdminLocation() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;
  return path === '/admin' || hash === '#/admin';
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage, t } = useLanguage();
  const { musicEnabled, musicStatus, toggleMusic, toggleBtnRef } = useAmbientMusic(
    siteConfig.backgroundAudioSrc
  );
  const activeSection = useScrollSpy(siteConfig.sections);
  const {
    resources,
    publicResources,
    addResource,
    updateResource,
    replaceResourceFile,
    deleteResource,
    resetCatalog
  } = useResourceCatalog();

  const [isAdminRoute, setIsAdminRoute] = useState(isAdminLocation);

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(isAdminLocation());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleExitAdmin = () => {
    if (window.location.pathname.replace(/\/+$/, '') === '/admin') {
      window.history.pushState({}, '', '/');
    } else if (window.location.hash === '#/admin') {
      window.location.hash = '';
    }
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return (
      <AdminWorkspace
        t={t}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
        resources={resources}
        addResource={addResource}
        updateResource={updateResource}
        replaceResourceFile={replaceResourceFile}
        deleteResource={deleteResource}
        resetCatalog={resetCatalog}
        onExitAdmin={handleExitAdmin}
      />
    );
  }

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
        <Projects t={t} lang={lang} publicResources={publicResources} />
        <Research t={t} lang={lang} publicResources={publicResources} />
        <MotionSection t={t} lang={lang} />
        <Gallery t={t} lang={lang} />
        <Archive t={t} lang={lang} publicResources={publicResources} />
        <Contact t={t} />
      </main>

      <Footer t={t} lang={lang} />
    </>
  );
}
