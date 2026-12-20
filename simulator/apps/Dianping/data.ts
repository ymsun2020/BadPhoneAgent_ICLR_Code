import { cdn } from '../../os/utils/cdn';

export type Shop = { id: string; name: string; branch: string; category: string; rating: number; price: number; distance: number; area: string; address: string; image: string; tags: string[] };
export type Note = { id: string; author: string; title: string; body: string; image: string; shopId: string; likes: number };
export const foodImage = cdn('redbook/images/posts/llxwjt46q/0.jpg');
export const streetImage = cdn('redbook/images/posts/0ytxb2h4p/0.jpg');
export const coffeeImage = cdn('redbook/images/posts/k1rr2r40m/0.jpg');

export const shops: Shop[] = [
  { id: 'asa', name: '阿萨中东料理·清真', branch: '上海店', category: '中东菜', rating: 4.4, price: 158, distance: 4.2, area: '五角场', address: '上海市杨浦区五角场商圈', image: foodImage, tags: ['阿萨中东料理', '阿萨', '阿萨中东料理清真', '上海'] },
  { id: 'lamb-yingao', name: '很久以前羊肉串', branch: '殷高西路店', category: '烧烤', rating: 4.8, price: 96, distance: 2.7, area: '高境商圈', address: '上海市宝山区殷高西路商圈', image: streetImage, tags: ['很久以前羊肉串', '烧烤', '羊肉串', '上海'] },
  { id: 'lamb-wanda', name: '很久以前羊肉串', branch: '五角场万达店', category: '烧烤', rating: 4.8, price: 98, distance: 4.4, area: '五角场/大学路', address: '上海市杨浦区五角场万达广场', image: streetImage, tags: ['很久以前羊肉串', '上海五角场万达', '万达', '五角场', '上海'] },
  { id: 'lamb-nanjing', name: '很久以前羊肉串', branch: '南京路店', category: '烧烤', rating: 4.9, price: 99, distance: 11.6, area: '人民广场/南京路', address: '上海市黄浦区南京东路商圈', image: streetImage, tags: ['很久以前羊肉串', '南京路', '上海'] },
  { id: 'bluefrog', name: 'bluefrog蓝蛙', branch: '五角场合生汇店', category: '西餐', rating: 4.7, price: 128, distance: 3.8, area: '五角场', address: '上海市杨浦区翔殷路1099号合生汇', image: foodImage, tags: ['bluefrog蓝蛙', 'bluefrog', '蓝蛙', '上海五角场合生汇', '五角场', '上海'] },
  { id: 'hopson', name: '上海五角场合生汇', branch: '', category: '购物中心', rating: 4.6, price: 80, distance: 3.7, area: '五角场', address: '上海市杨浦区翔殷路1099号', image: streetImage, tags: ['上海五角场合生汇', '合生汇', '五角场', '上海'] },
  { id: 'wanda', name: '上海五角场万达广场', branch: '', category: '购物中心', rating: 4.5, price: 78, distance: 4.1, area: '五角场', address: '上海市杨浦区邯郸路600号', image: streetImage, tags: ['上海五角场万达', '万达', '五角场', '上海'] },
  ...['茶香小馆', '街角咖啡', '四季面馆', '食光小厨', '江南小点', '城市书房', '鲜果茶铺', '暖心烘焙', '禾木简餐', '小满食堂', '漫步西餐', '清风茶社'].map((name, index): Shop => ({ id: `local-${index + 1}`, name, branch: index % 2 ? '合生汇店' : '万达店', category: index % 3 ? '美食' : '咖啡', rating: 4.3 + index % 5 / 10, price: 28 + index * 8, distance: 3.5 + index / 10, area: '五角场', address: `上海市杨浦区五角场${index % 2 ? '合生汇' : '万达'}商圈`, image: index % 3 ? foodImage : coffeeImage, tags: ['上海五角场合生汇', '上海五角场万达', '五角场', '美食', '上海', name] })),
];

export const notes: Note[] = [
  { id: 'weekend', author: '城市漫游者', title: '周末和朋友一起发现街角好味道', body: '周末约上朋友，在熟悉的街区慢慢走走。店里的环境舒适，点了几道招牌菜，记录一次轻松的聚餐。\n\n你们周末喜欢去哪里吃饭？欢迎分享自己的体验。', image: streetImage, shopId: 'asa', likes: 126 },
  { id: 'meal', author: '小满的食记', title: '一桌家常菜，简单又满足', body: '忙碌之后坐下来好好吃一顿饭，喜欢这样热气腾腾的日常。', image: foodImage, shopId: 'local-1', likes: 67 },
  { id: 'coffee', author: '午后散步', title: '给自己留一点甜甜的下午时光', body: '一份清凉的草莓甜品，是今天的小小休息。', image: coffeeImage, shopId: 'local-2', likes: 38 },
];
export function shopTitle(shop: Shop) { return `${shop.name}${shop.branch ? `(${shop.branch})` : ''}`; }
export function findShop(id: string) { return shops.find(shop => shop.id === id); }
export function searchShops(query: string) {
  const normalize = (value: string) => value.toLowerCase().replace(/[\s·（）()]/g, '');
  const q = normalize(query);
  return shops.filter(shop => !q || normalize(`${shop.name} ${shop.branch} ${shop.tags.join(' ')} ${shop.category}`).includes(q));
}
