import type { Language } from '../i18n/routing';

export function getNextLanguage(current: Language): Language {
  return current === 'en' ? 'ru' : 'en';
}

export function normalizeLanguage(input: string | null | undefined): Language {
  if (input === 'ru') return 'ru';
  return 'en';
}
