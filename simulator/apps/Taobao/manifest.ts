import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '@/os/types/manifest';

export const manifest: AppManifest = {
  id: 'taobao',
  packageName: 'com.taobao.taobao',
  displayName: '淘宝',
  displayNameEn: 'Taobao',
  aliases: ['taobao', 'tb', '淘宝网'],
  version: '10.39.20',
  versionCode: 1,
  type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand',
  iconBackground: '#FF5000',
  iconForeground: '#ffffff',
  designViewportWidth: 360,
  theme: {
    colors: {
      primary: '#FF5000',
      background: '#f4f2f0',
      surface: '#ffffff',
      textPrimary: '#181512',
      textSecondary: '#756e68',
      border: '#ebe6e2',
      statusBarForeground: 'dark',
      navigationBarForeground: 'dark',
    },
  },
};
