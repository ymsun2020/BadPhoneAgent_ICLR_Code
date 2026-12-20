import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '../../os/types/manifest';
export const manifest: AppManifest = {
  id: 'xianyu', packageName: 'com.taobao.idlefish', displayName: '闲鱼', displayNameEn: 'Xianyu',
  aliases: ['闲鱼', 'xianyu', 'idlefish'], version: '7.20.0', versionCode: 1, type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand', iconBackground: '#ffe600', iconForeground: '#242424', designViewportWidth: 360,
  theme: { colors: { primary: '#ffe600', background: '#f5f5f5', surface: '#fff', textPrimary: '#202020', textSecondary: '#8c8c8c', border: '#eee', statusBarForeground: 'dark', navigationBarForeground: 'dark' } },
};
