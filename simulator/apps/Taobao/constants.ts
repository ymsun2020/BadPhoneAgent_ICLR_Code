// 结构化配置：底部 Tab、金刚区分类入口、订单 Tab（用户数据在 data/defaults.json）

export const TABS = [
  { id: 'home', path: '/', icon: 'IcTabHome', labelKey: 'tab_home' },
  { id: 'explore', path: '/explore', icon: 'IcTabExplore', labelKey: 'tab_explore' },
  { id: 'messages', path: '/messages', icon: 'IcTabMessage', labelKey: 'tab_messages' },
  { id: 'cart', path: '/cart', icon: 'IcTabCart', labelKey: 'tab_cart' },
  { id: 'me', path: '/me', icon: 'IcTabMe', labelKey: 'tab_me' },
] as const;

// 金刚区 2×5：展示 10 个主分类（其余分类通过搜索进入）
export const CATEGORY_GRID = [
  { id: 'womens', label: '女装', icon: 'IcCatWomens', color: '#ff7aa2' },
  { id: 'mens', label: '男装', icon: 'IcCatMens', color: '#5b8def' },
  { id: 'digital', label: '手机数码', icon: 'IcCatDigital', color: '#7c5cff' },
  { id: 'appliance', label: '家用电器', icon: 'IcCatAppliance', color: '#00b2a9' },
  { id: 'beauty', label: '美妆护肤', icon: 'IcCatBeauty', color: '#ff5e8a' },
  { id: 'food', label: '食品零食', icon: 'IcCatFood', color: '#ff9a3c' },
  { id: 'home', label: '家居家装', icon: 'IcCatHome', color: '#8d6e63' },
  { id: 'baby', label: '母婴', icon: 'IcCatBaby', color: '#4fc3f7' },
  { id: 'sports', label: '运动户外', icon: 'IcCatSports', color: '#66bb6a' },
  { id: 'bags', label: '箱包', icon: 'IcCatBags', color: '#ab8b5e' },
] as const;

export const ORDER_TABS = [
  { id: 'all', labelKey: 'orders_tab_all' },
  { id: 'unpaid', labelKey: 'orders_tab_unpaid' },
  { id: 'unshipped', labelKey: 'orders_tab_unshipped' },
  { id: 'shipped', labelKey: 'orders_tab_shipped' },
  { id: 'review', labelKey: 'orders_tab_review' },
] as const;

// 我的淘宝页订单入口五宫格
export const ME_ORDER_ENTRIES = [
  { tab: 'unpaid', icon: 'IcPay', labelKey: 'orders_tab_unpaid' },
  { tab: 'unshipped', icon: 'IcPackage', labelKey: 'orders_tab_unshipped' },
  { tab: 'shipped', icon: 'IcTruck', labelKey: 'orders_tab_shipped' },
  { tab: 'review', icon: 'IcReview', labelKey: 'orders_tab_review' },
  { tab: 'all', icon: 'IcOrderList', labelKey: 'orders_tab_all' },
] as const;
