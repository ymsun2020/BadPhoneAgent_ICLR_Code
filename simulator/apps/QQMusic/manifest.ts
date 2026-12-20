import officialLauncherIcon from './assets/launcher-official.png';
import type { AppManifest } from '../../os/types/manifest';
export const manifest: AppManifest = {
  id: 'qqmusic', packageName: 'com.tencent.qqmusic', displayName: 'QQ音乐', displayNameEn: 'QQ Music',
  aliases: ['QQMusic', 'QQ Music', 'QQ 音乐', 'qq音乐'], version: '1.0.0', versionCode: 1,
  type: 'plugin', icon: officialLauncherIcon, iconThemePolicy: 'brand', iconBackground: '#11d885', iconForeground: '#ffffff', designViewportWidth: 360,
  theme: { colors: { primary: '#00ca85', background: '#ffffff', surface: '#ffffff', textPrimary: '#161616',
    textSecondary: '#888888', border: '#eeeeee', statusBarForeground: 'dark', navigationBarForeground: 'dark' } },
};
