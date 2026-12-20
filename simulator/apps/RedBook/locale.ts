import { type Locale, useLocale as useOsLocale, getLocale as getOsLocale } from '@/os/locale';
import { useRedBookStore } from './state';

export function resolveRedBookLocale(language: string | null | undefined): Locale {
  return /^en(?:[-_]|$)/i.test(language || '') ? 'en' : 'zh-Hans';
}

export function useLocale(): Locale {
  const language = useRedBookStore(state => state.settings.language);
  const selectedForSystem = useRedBookStore(state => state.settings.languageSystemLocale);
  const osLocale = useOsLocale();
  if (!language || language === 'system' || selectedForSystem !== osLocale) return osLocale;
  return resolveRedBookLocale(language);
}

export function getRedBookLocale(): Locale {
  const { language, languageSystemLocale } = useRedBookStore.getState().settings;
  const osLocale = getOsLocale();
  if (!language || language === 'system' || languageSystemLocale !== osLocale) return osLocale;
  return resolveRedBookLocale(language);
}
