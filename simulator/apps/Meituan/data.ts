import { cdn } from '../../os/utils/cdn';
import type { Merchant, Order } from './types';

export const foodImage = cdn('redbook/images/posts/u2z4yijag/0.jpg');
export const merchants: Merchant[] = [
  { id: 'coco', name: 'CoCo都可（建配龙店）', nameEn: 'CoCo Tea · Jianpeilong', kind: 'drink', address: '逸仙路店铺广场 1 楼', distance: '1.2km', rating: 4.3, price: 16, image: cdn('taobao/images/tea.jpg'), icon: '🥤', tags: ['奶茶', 'coco', '都可', '饮品'] },
  { id: 'coco-guoquan', name: 'CoCo都可（国权北店）', nameEn: 'CoCo Tea · Guoquan', kind: 'drink', address: '国权北路生活广场', distance: '2.4km', rating: 4.3, price: 18, image: cdn('taobao/images/tea.jpg'), icon: '🥤', tags: ['奶茶', 'coco', '都可', '饮品'] },
  { id: 'dumplings', name: '吉祥馄饨·饺子（何家湾店）', nameEn: 'Jixiang Wontons · Hejiawan', kind: 'food', address: '何家湾路邻里中心', distance: '800m', rating: 4.7, price: 27.2, image: foodImage, icon: '🥟', tags: ['美食', '外卖', '饺子', '馄饨'] },
  { id: 'squirrel', name: '松鼠便利（淞南）', nameEn: 'Squirrel Convenience · Songnan', kind: 'retail', address: '淞南路便民生活中心', distance: '1.1km', rating: 4.8, price: 18.8, image: cdn('taobao/images/snack.jpg'), icon: '🛍️', tags: ['闪购', '便利店', '零食', '超市', '松鼠'] },
  { id: 'mei-ktv', name: '魅KTV·AI嗨唱（新江湾悠方店）', nameEn: 'Mei KTV · Xinjiangwan', kind: 'ktv', address: '殷行路悠方购物中心 L3', distance: '1.1km', rating: 4.0, price: 55, image: '', icon: '🎤', tags: ['ktv', '魅', '唱歌', '休闲娱乐'] },
  { id: 'mei-ktv-wujiaochang', name: '魅KTV·AI嗨唱（五角场店）', nameEn: 'Mei KTV · Wujiaochang', kind: 'ktv', address: '五角场商业中心', distance: '4.6km', rating: 4.2, price: 29, image: '', icon: '🎵', tags: ['ktv', '魅', '唱歌', '休闲娱乐'] },
];

export const initialOrders: Order[] = [
  { id: 'takeout-1', merchantId: 'dumplings', kind: 'takeout', title: '鲜肉馄饨 + 小菜', amount: 27.2, date: '2026-06-06 12:16', status: 'completed', items: ['鲜肉馄饨', '时令小菜'] },
  { id: 'retail-1', merchantId: 'squirrel', kind: 'retail', title: '饮用水、日用清洁用品', amount: 18.8, date: '2026-07-25 04:21', status: 'completed', items: ['饮用纯净水 550ml', '日用清洁湿巾'] },
  { id: 'voucher-1', merchantId: 'coco', kind: 'voucher', title: '一口椰奶莓莓果 / 果茶 2 选 1', amount: 1.9, date: '2026-05-05', status: 'unpaid', items: ['CoCo 饮品团购券'] },
];
export const findMerchant = (id: string) => merchants.find(shop => shop.id === id);
