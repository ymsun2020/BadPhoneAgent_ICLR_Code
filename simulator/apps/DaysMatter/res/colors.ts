// 供 dimensToCssVars(colors, { prefix: '--app-c-' }) 生成颜色 CSS 变量。
// key camelCase → --app-c-kebab-case。仅放 Tailwind 不便直接表达/需复用的颜色。
export const colors = {
  topbar: '#3B93D9',       // 顶栏蓝
  cardTitleBar: '#F0A020', // 卡片橙色标题条
  cardTitleBarPinned: '#3B93D9', // 置顶/新建卡片蓝色标题条
  dayNumber: '#4A4A4A',    // 天数大字
  dateText: '#9B9B9B',     // 日期灰字
  pageBg: '#ECECEC',       // 页面浅灰背景
  detailBg: '#C79A63',     // 详情页木纹暖色底
} as const;
