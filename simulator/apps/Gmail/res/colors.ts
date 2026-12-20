// Tier-2 组件级颜色:只放 Tailwind/manifest 主题表达不了的(来自 palette 采样 + 真机截图对照)。
// 经 dimensToCssVars(colors, {prefix:'--app-c-'}) 注入,页面用 text-(--app-c-xxx) / bg-(--app-c-xxx)。
export const colors = {
  chip_bg: '#E9EEF6',        // 搜索栏底色
  accent_red: '#D93025',     // 未读徽章
  tab_bar_bg: '#F6F8FC',     // 底部 tab 栏
  tab_pill_bg: '#C2E7FF',    // 选中 tab 的椭圆底
  star: '#1B66C9',           // 星标填充(真机是蓝色,非红)
  fab_bg: '#C2E7FF',         // Compose FAB 底色(M3 tonal)
  fab_text: '#001D35',       // FAB 图标与文字
  drawer_active_bg: '#FCE8E6',   // 抽屉选中项底(浅红)
  drawer_active_text: '#C5221F', // 抽屉选中项文字/图标(红)
  gmail_red: '#EA4335',      // Gmail logo 红
} as const;

export const colorsDark: Partial<typeof colors> = {} as const;
