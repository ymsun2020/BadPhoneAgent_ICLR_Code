import officialLauncherIcon from './assets/launcher-official.jpg';
import type { AppManifest } from '@/os/types/manifest';
export const manifest: AppManifest = {
 id:'youtube',packageName:'com.google.android.youtube',displayName:'YouTube',displayNameEn:'YouTube',aliases:['YouTube','youtube','com.google.android.youtube'],version:'21.35.442',versionCode:1,type:'plugin',icon: officialLauncherIcon, iconThemePolicy: 'brand',iconBackground:'#ffffff',designViewportWidth:412,
 theme:{colors:{primary:'#ff0033',primaryDark:'#d70027',background:'#0f0f0f',surface:'#212121',textPrimary:'#f1f1f1',textSecondary:'#aaaaaa',border:'#303030',statusBarForeground:'light',navigationBarForeground:'light'}}
};
