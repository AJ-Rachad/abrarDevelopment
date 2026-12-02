import type { Locale, Dict } from './types';
import fr from './fr';
import en from './en';
import ar from './ar';

const dictionaries: Record<Locale, Dict> = { fr, en, ar };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale] ?? fr;
}

export function dirFor(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function localePath(locale: Locale, hash = ''): string {
  const root = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const base = locale === 'fr' ? root : `${root}${locale}/`;
  return hash ? `${base}${hash}` : base;
}

export const LOCALES: Array<{ code: Locale; label: string; native: string }> = [
  { code: 'fr', label: 'FR', native: 'Français' },
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'ar', label: 'ع', native: 'العربية' },
];
