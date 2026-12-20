import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '@/os/types/manifest';

export const manifest: AppManifest = {
  id: 'daysmatter',
  packageName: 'com.mobilegym.daysmatter',
  displayName: '倒数日',
  displayNameEn: 'Days Matter',
  aliases: ['daysmatter', '倒数日', '纪念日', '倒数'],
  version: '1.0.0',
  versionCode: 1,
  type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand',
  iconBackground: '#3B93D9',
  iconForeground: '#FFFFFF',
  designViewportWidth: 390,
  theme: {
    colors: {
      primary: '#3B93D9',
      background: '#ECECEC',
      surface: '#FFFFFF',
      textPrimary: '#333333',
      textSecondary: '#9B9B9B',
      border: '#E3E3E3',
      statusBarForeground: 'light',
      navigationBarForeground: 'dark',
    },
  },
};
