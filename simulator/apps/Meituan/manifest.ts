import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '../../os/types/manifest';
export const manifest: AppManifest = {
  id: 'meituan', packageName: 'com.sankuai.meituan', displayName: '美团', displayNameEn: 'Meituan',
  aliases: ['美团', 'meituan', '美团外卖'], version: '1.0.0', versionCode: 1, type: 'plugin',
  icon: officialLauncherIcon, iconThemePolicy: 'brand', iconBackground: '#ffdf00', iconForeground: '#222222', designViewportWidth: 360,
  theme: { colors: { primary: '#ffdf00', background: '#f5f5f6', surface: '#ffffff', textPrimary: '#222222', textSecondary: '#999999', border: '#eeeeee', statusBarForeground: 'dark', navigationBarForeground: 'dark' } },
};
