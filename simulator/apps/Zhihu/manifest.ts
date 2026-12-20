import icon from './assets/launcher-official.png';
import type { AppManifest } from '../../os/types/manifest';
export const manifest: AppManifest = {
 id:'zhihu', packageName:'com.zhihu.android', displayName:'知乎', displayNameEn:'Zhihu', aliases:['知乎','zhihu'], version:'1.0.0', versionCode:1, type:'plugin',
 icon, iconThemePolicy:'brand', iconBackground:'#1772f6', iconForeground:'#fff', designViewportWidth:360,
 theme:{colors:{primary:'#1772f6',background:'#fff',surface:'#fff',textPrimary:'#17181a',textSecondary:'#8e939c',border:'#f2f3f5',statusBarForeground:'dark',navigationBarForeground:'dark'}},
};
