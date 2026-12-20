import icon from './assets/launcher-official.png';
import type { AppManifest } from '../../os/types/manifest';
export const manifest: AppManifest = {
    id: 'tieba', packageName: 'com.baidu.tieba', displayName: '百度贴吧', displayNameEn: 'Baidu Tieba', aliases: ['贴吧', '百度贴吧', 'tieba'], version: '1.0.0', versionCode: 1, type: 'plugin', icon, iconThemePolicy: 'brand', iconBackground: '#4384ff', iconForeground: '#ffffff', designViewportWidth: 360,
    theme: { colors: { primary: '#456cff', background: '#f3f3f7', surface: '#ffffff', textPrimary: '#17191d', textSecondary: '#999ba5', border: '#efeff3', statusBarForeground: 'dark', navigationBarForeground: 'dark' } },
};
