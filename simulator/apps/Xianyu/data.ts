import { cdn } from '../../os/utils/cdn';
import type { Product, Seller } from './types';
const image = (file: string) => cdn(`ebay/images/${file}.jpg`);
// Public shop titles anchor the observed browsing screens; descriptions are neutral fixtures.
export const SELLERS: Seller[] = [
  { id:'snowball', name:'杭州雪球严选专营店', city:'杭州', intro:'认真挑选每一件好物，商品细节可咨询。', avatar:'雪' },
  { id:'gongyu', name:'共裕严选石家庄仓', city:'石家庄', intro:'数码闲置好物，支持查看商品实拍。', avatar:'共' },
  { id:'green', name:'小林的闲置铺', city:'杭州', intro:'让闲置的好物继续发光。', avatar:'林' },
];
export const PRODUCTS: Product[] = [
 {id:'ipad-air',sellerId:'snowball',title:'Apple/苹果 iPad Air 6代 11英寸 128GB WiFi版',description:'平板功能正常，屏幕清晰。配件和成色请查看商品图片，有问题欢迎咨询。',priceCents:260900,originalPriceCents:299900,image:image('tablet__apple'),city:'杭州',condition:'99新',shipping:'包邮',wants:124},
 {id:'iphone',sellerId:'snowball',title:'Apple/苹果 iPhone 16 128GB 日常自用手机',description:'手机功能正常，外观保存良好。具体配件和成色可联系卖家确认。',priceCents:302900,originalPriceCents:359900,image:image('phone__apple'),city:'杭州',condition:'95新',shipping:'包邮',wants:86},
 {id:'redmi-pad',sellerId:'gongyu',title:'xiaomi/小米 Redmi K Pad 12GB+512GB WiFi版',description:'平板各项功能正常，适合日常学习和娱乐。支持咨询商品详情。',priceCents:209636,originalPriceCents:249900,image:image('tablet__samsung'),city:'石家庄',condition:'95新',shipping:'包邮',wants:211},
 {id:'lenovo-pad',sellerId:'gongyu',title:'Lenovo/联想 小新平板 学习办公平板电脑',description:'平板功能正常，出闲置。物品详情以实际描述为准。',priceCents:93400,originalPriceCents:129900,image:image('tablet__lenovo'),city:'石家庄',condition:'9成新',shipping:'包邮',wants:31},
 {id:'bicycle',sellerId:'green',title:'通勤自行车 车况良好 同城自提',description:'周末骑行用的自行车，刹车和变速正常，可以约时间看车。',priceCents:65000,originalPriceCents:180000,image:image('bicycle__giant'),city:'杭州',condition:'9成新',shipping:'同城自提',wants:18},
 {id:'camera',sellerId:'green',title:'佳能相机 带镜头 收纳包一起出',description:'正常使用的相机，配有收纳包。欢迎咨询详细配置。',priceCents:158000,originalPriceCents:280000,image:image('camera__canon'),city:'杭州',condition:'95新',shipping:'买家承担运费',wants:36},
];
