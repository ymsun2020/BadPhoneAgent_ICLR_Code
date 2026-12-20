import type { AppManifest } from '@/os/types/manifest';
import { IcLauncher } from './res/icons';

export const manifest: AppManifest = {
  id: 'mosaic',
  packageName: 'com.mobilegym.mosaic',
  displayName: '拼图',
  displayNameEn: 'Mosaic',
  aliases: ['mosaic', '拼图', '社交'],
  version: '1.0.0',
  versionCode: 1,
  type: 'plugin',
  icon: IcLauncher,
  iconBackground: '#d4472f',
  iconForeground: '#fffdf8',
  designViewportWidth: 390,
  theme: {
    colors: {
      primary: '#d4472f',
      background: '#f7f4ed',
      surface: '#fffdf8',
      textPrimary: '#1e1d1a',
      textSecondary: '#716d64',
      border: '#d8d2c5',
      statusBarForeground: 'dark',
      navigationBarForeground: 'dark',
    },
  },
};
