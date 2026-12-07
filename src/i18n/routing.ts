export type Language = 'en' | 'ru';
export type PageKey = 'home' | 'founder' | 'contact';

export function detectLanguageFromLocation(
  pathname: string,
  docLang?: string
): Language {
  const path = pathname.toLowerCase();
  if (path === '/ru' || path.startsWith('/ru/')) {
    return 'ru';
  }
  if (docLang && docLang.toLowerCase().startsWith('ru')) {
    return 'ru';
  }
  return 'en';
}

export function detectPageFromLocation(
  pathname: string,
  bodyPageAttr?: string
): PageKey {
  const path = pathname.toLowerCase();
  if (path.includes('/founder')) return 'founder';
  if (path.includes('/contact')) return 'contact';
  if (
    path === '/' ||
    path === '/index.html' ||
    path === '/ru' ||
    path === '/ru/' ||
    path === '/ru/index.html'
  ) {
    return 'home';
  }
  if (
    bodyPageAttr === 'home' ||
    bodyPageAttr === 'founder' ||
    bodyPageAttr === 'contact'
  ) {
    return bodyPageAttr;
  }
  return 'home';
}

export function buildHref(targetPage: PageKey, targetLang: Language): string {
  const langPrefix = targetLang === 'ru' ? '/ru' : '';
  switch (targetPage) {
    case 'home':
      return targetLang === 'ru' ? '/ru/' : '/';
    case 'founder':
      return `${langPrefix}/founder/`;
    case 'contact':
      return `${langPrefix}/contact/`;
  }
}

export function getPageTitle(targetPage: PageKey, targetLang: Language): string {
  const brand = 'Sarkisian for EU Initiative';
  if (targetLang === 'ru') {
    switch (targetPage) {
      case 'home':
        return `${brand} — Суверенный Edge AI`;
      case 'founder':
        return `Саркисян Александр Давидович — Основатель | ${brand}`;
      case 'contact':
        return `Контакты — ${brand}`;
    }
  }
  switch (targetPage) {
    case 'home':
      return `${brand} — Sovereign Edge AI Research`;
    case 'founder':
      return `Aleksandr Sarkisian — Founder | ${brand}`;
    case 'contact':
      return `Contact — ${brand}`;
  }
}
