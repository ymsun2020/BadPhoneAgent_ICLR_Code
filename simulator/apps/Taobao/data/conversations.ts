import type { TaobaoConversation } from '../types';

// The order and presentation follow task_0152; message bodies are neutral fixtures.
export const initialConversations: TaobaoConversation[] = [
  ['ai', 'AI购物助手', 'AI', '#ff6b35', 'service', '有什么购物问题，都可以来问我。'],
  ['vip', '88VIP权益助手', '88', '#a98045', 'service', '查看你的会员权益。'],
  ['health', '阿里健康大药房', '健', '#ff5737', 'shop', '您好，请问有什么可以帮您？'],
  ['coins', '淘金币省钱助手', '金', '#ffad19', 'promotion', '今日金币活动已更新。'],
  ['delivery', '淘宝闪购消息通知', '闪', '#ff6600', 'logistics', '欢迎使用淘宝闪购。'],
  ['subsidy', '百亿补贴官方频道', '补', '#fa4b4b', 'promotion', '查看本周精选好物。'],
  ['dongpai', '动派旗舰店', '动', '#343434', 'shop', '您好，欢迎光临！请问想了解哪款商品？'],
  ['torras', '图拉斯旗舰店', '图', '#313640', 'shop', '感谢关注，有问题可以随时联系我们。'],
].map(([id, title, avatarText, avatarColor, category, text], index) => ({
  id, title, avatarText, avatarColor,
  category: category as TaobaoConversation['category'],
  ...(category === 'shop' ? { shopId: id } : {}),
  unread: index === 6 ? 1 : 0,
  timeLabel: index < 2 ? '今天' : '昨天',
  messages: [{ id: `${id}_welcome`, sender: category === 'shop' ? 'shop' : 'system', text, timeLabel: '昨天 16:30' }],
}));
