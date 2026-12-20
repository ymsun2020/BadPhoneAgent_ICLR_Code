import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '@/os/types/manifest';
export const manifest: AppManifest = {
  id: 'weibo', packageName: 'com.sina.weibo', displayName: '微博', displayNameEn: 'Weibo',
  aliases: ['Weibo', '微博', '新浪微博'], version: '16.8.3', versionCode: 1, type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand', iconBackground: '#ffffff', iconForeground: '#e73e36', designViewportWidth: 412,
  theme: { colors: { primary: '#ff8200', background: '#f3f3f3', surface: '#ffffff', textPrimary: '#333333', textSecondary: '#939393', border: '#eeeeee', statusBarForeground: 'dark', navigationBarForeground: 'dark' } },
};
