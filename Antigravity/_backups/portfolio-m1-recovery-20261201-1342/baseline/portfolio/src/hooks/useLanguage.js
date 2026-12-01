import { useState, useEffect, useCallback } from 'react';
import { translations } from '../data/translations';

const STORAGE_KEY = 'portfolio_lang';

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ko' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export function useLanguage() {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = translations[lang].meta.pageTitle;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ko' : 'en'));
  }, []);

  const t = translations[lang];

  return { lang, setLang, toggleLanguage, t };
}
