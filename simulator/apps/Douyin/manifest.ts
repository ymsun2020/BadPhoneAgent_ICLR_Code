import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '@/os/types/manifest';
export const manifest: AppManifest = {
  id: 'douyin', packageName: 'com.ss.android.ugc.aweme', displayName: '抖音', displayNameEn: 'Douyin',
  aliases: ['Douyin', '抖音'], version: '39.8.0', versionCode: 1, type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand', iconBackground: '#161823', designViewportWidth: 412,
  theme: { colors: { primary: '#fe2c55', primaryDark: '#df2349', background: '#000000', surface: '#ffffff', textPrimary: '#161823', textSecondary: '#8a8b91', border: '#efefef', statusBarForeground: 'light', navigationBarForeground: 'light' } },
};
