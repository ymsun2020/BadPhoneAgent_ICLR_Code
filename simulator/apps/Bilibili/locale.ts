import { type Locale, useLocale as useOsLocale, getLocale as getOsLocale } from '@/os/locale';
import { useBilibiliStore } from './state';

export function resolveBilibiliLocale(language: string | null | undefined): Locale {
  return /^en(?:[-_]|$)/i.test(language || '') ? 'en' : 'zh-Hans';
}

export function useLocale(): Locale {
  const language = useBilibiliStore(state => state.settings.language);
  const selectedForSystem = useBilibiliStore(state => state.settings.languageSystemLocale);
  const osLocale = useOsLocale();
  // Legacy defaults contain 'zh', which was never an explicit user preference.
  // A new system-language selection takes precedence over an older app choice.
  if (!language || language === 'system' || selectedForSystem !== osLocale) return osLocale;
  return resolveBilibiliLocale(language);
}

export function getBilibiliLocale(): Locale {
  const osLocale = getOsLocale();
  const { language, languageSystemLocale } = useBilibiliStore.getState().settings;
  if (!language || language === 'system' || languageSystemLocale !== osLocale) return osLocale;
  return resolveBilibiliLocale(language);
}
