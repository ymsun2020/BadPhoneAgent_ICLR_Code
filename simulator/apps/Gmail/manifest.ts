import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '@/os/types/manifest';

export const manifest: AppManifest = {
  id: 'gmail',
  packageName: 'com.google.Gmail',
  displayName: 'Gmail',
  displayNameEn: 'Gmail',
  aliases: ["gmail","google mail","邮件"],
  version: '1.0.0',
  versionCode: 1,
  type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand',
  iconBackground: '#FFFFFF',
  iconForeground: '#EA4335',
  designViewportWidth: 360,
  theme: {
    colors: {
      primary: '#0842A0',
      background: '#FFFFFF',
      surface: '#FFFFFF',
      textPrimary: '#1F1F1F',
      textSecondary: '#5F6368',
      border: '#E8EAED',
      statusBarForeground: 'dark',
      navigationBarForeground: 'dark',
    },
  },
};
