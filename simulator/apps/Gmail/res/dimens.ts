// 复用尺寸(来自 palette 采样,单位 px)。经 dimensToCssVars 注入 --app-xxx,页面用 h-(--app-xxx)。
export const dimens = {
  row_height: 88,
  tab_bar_height: 84,
  search_bar_height: 56,
  fab_height: 56,
} as const;
