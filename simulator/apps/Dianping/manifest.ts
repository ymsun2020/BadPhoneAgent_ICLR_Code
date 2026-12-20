import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '@/os/types/manifest';

export const manifest: AppManifest = {
  id: 'dianping', packageName: 'com.dianping.v1', displayName: '大众点评', displayNameEn: 'Dianping',
  aliases: ['dianping', '大众点评', '点评'], version: '1.0.0', versionCode: 1, type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand', iconBackground: '#ff6633', iconForeground: '#ffffff', designViewportWidth: 360,
  theme: { colors: { primary: '#ff6633', background: '#f6f6f6', surface: '#ffffff', textPrimary: '#161616', textSecondary: '#8c8c8c', border: '#ededed', statusBarForeground: 'dark', navigationBarForeground: 'dark' } },
};
