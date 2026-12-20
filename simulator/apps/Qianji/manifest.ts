import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '@/os/types/manifest';

export const manifest: AppManifest = {
  id: 'qianji',
  packageName: 'com.mobilegym.qianji',
  displayName: '钱迹',
  displayNameEn: 'Qianji',
  aliases: ['qianji', '记账', '账本', '钱迹'],
  version: '1.0.0',
  versionCode: 1,
  type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand',
  iconBackground: '#111111',
  iconForeground: '#3697FF',
  designViewportWidth: 390,
  theme: {
    colors: {
      primary: '#3697FF',
      background: '#000000',
      surface: '#191919',
      textPrimary: '#D5D5D5',
      textSecondary: '#777777',
      border: '#272727',
      statusBarForeground: 'light',
      navigationBarForeground: 'light',
    },
  },
};
