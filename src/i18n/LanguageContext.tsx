import React, { createContext, useContext, useEffect, useState } from 'react';
import { CONTENT, type LocalizedContent } from '../data/content';
import {
  buildHref,
  detectLanguageFromLocation,
  detectPageFromLocation,
  getPageTitle,
  type Language,
  type PageKey,
} from './routing';

interface LanguageContextValue {
  lang: Language;
  page: PageKey;
  t: LocalizedContent;
  hrefFor: (targetPage: PageKey, targetLang?: Language) => string;
  navigateToPage: (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPage: PageKey,
    hash?: string
  ) => void;
  switchLanguageReload: (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetLang: Language
  ) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = detectLanguageFromLocation(
    window.location.pathname,
    document.documentElement.lang
  );
  const [page, setPage] = useState<PageKey>(() =>
    detectPageFromLocation(window.location.pathname, document.body.dataset.page)
  );

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = getPageTitle(page, lang);
  }, [lang, page]);

  useEffect(() => {
    const onPopState = () => {
      const next = detectPageFromLocation(
        window.location.pathname,
        document.body.dataset.page
      );
      setPage(next);
      document.title = getPageTitle(next, lang);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [lang]);

  const hrefFor = (targetPage: PageKey, targetLang: Language = lang) =>
    buildHref(targetPage, targetLang);

  const navigateToPage = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPage: PageKey,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    const baseUrl = buildHref(targetPage, lang);
    const targetUrl = hash ? `${baseUrl}${hash}` : baseUrl;

    if (targetPage !== page) {
      window.history.pushState({ page: targetPage }, '', targetUrl);
      setPage(targetPage);
      document.title = getPageTitle(targetPage, lang);
    } else if (hash) {
      window.history.replaceState({ page: targetPage }, '', targetUrl);
    }

    if (hash) {
      const id = hash.replace(/^#/, '');
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 30);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Real page reload when switching language between root / and /ru/
  const switchLanguageReload = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetLang: Language
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    window.location.href = buildHref(page, targetLang);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        page,
        t,
        hrefFor,
        navigateToPage,
        switchLanguageReload,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
