import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '@/os/types/manifest';
export const manifest: AppManifest = {
 id: 'instagram', packageName: 'com.instagram.android', displayName: 'Instagram', displayNameEn: 'Instagram', aliases: ['Instagram', 'ins', 'com.instagram.android'], version: '446.0.0.49.77', versionCode: 1, type: 'plugin', icon: officialLauncherIcon, iconThemePolicy: 'brand', iconBackground: '#c837ab', designViewportWidth: 360,
 theme: { colors: { primary: '#515dff', primaryDark: '#3b45d0', background: '#ffffff', surface: '#f1f2f5', textPrimary: '#101114', textSecondary: '#73777d', border: '#e8e9eb', statusBarForeground: 'dark', navigationBarForeground: 'dark' } },
};
