import type { Product } from './commerceState';
import iphoneSource from './assets/ndss-0170-0004.png';
import kingstonSource from './assets/ndss-0199-0000.png';
import memorySource from './assets/ndss-0251-0000.png';
import chargingSource from './assets/ndss-0252-0000.png';
import pandoraSource from './assets/ndss-0254-0000.png';

// Source PNGs are unchanged. crop is the normalized photo rectangle [x, y, width, height].
// Prices are integer cents. The Pandora card shows 548 yuan; its product page shows 528 yuan.
export const trajectoryProducts: Product[] = [
  {
    id: 'iphone17pro',
    title: 'Apple/苹果【送1年碎屏电池保】iPhone 17 Pro',
    price: 799900, originalPrice: 799900, sales: 0,
    image: iphoneSource, crop: [0.045, 0.506, 0.188, 0.086],
    shop: 'Apple产品京东自营旗舰店', category: '手机',
    tags: ['苹果手机', '苹果17', 'iPhone17Pro', '手机数码'],
    specs: [{ name: '颜色', values: ['银色'] }, { name: '版本', values: ['标准版'] }],
  },
  {
    id: 'memory-juhor',
    title: 'JUHOR（玖合）32G（16G×2）台式机内存条',
    price: 73900, originalPrice: 73900, sales: 0,
    image: memorySource, crop: [0.0217, 0.143, 0.4686, 0.209],
    shop: '肆悦数码专营店', category: '内存条',
    tags: ['玖合', 'JUHOR', '内存条ddr4', '电脑内存', '32G', '16G×2'],
    specs: [{ name: '容量', values: ['32G（16G×2）'] }, { name: '颜色', values: ['白色'] }],
  },
  {
    id: 'charging-box',
    title: '适用小米SU7/YU7系列充电桩保护箱',
    price: 20570, originalPrice: 20570, sales: 0,
    image: chargingSource, crop: [0.0217, 0.1976, 0.4686, 0.2107],
    shop: '京喜自营官方店', category: '汽车用品',
    tags: ['充电桩盒子保护箱', '小米SU7', '小米YU7', '新能源', '保护箱'],
    specs: [{ name: '颜色', values: ['黑色'] }, { name: '安装方式', values: ['壁挂式'] }],
  },
  {
    id: 'pandora',
    title: '潘多拉（PANDORA）彩虹手链',
    price: 52800, originalPrice: 54800, sales: 0,
    image: pandoraSource, crop: [0.0217, 0.198, 0.4686, 0.2107],
    shop: 'PANDORA潘多拉', category: '手链',
    tags: ['潘多拉', 'PANDORA', '手链女生', '彩虹手链', '配饰'],
    specs: [{ name: '款式', values: ['彩虹手链'] }],
  },
  {
    id: 'kingston-memory',
    title: '金士顿（Kingston）FURY台式机内存条',
    price: 925251, originalPrice: 925251, sales: 0,
    image: kingstonSource, crop: [0.0217, 0.283, 0.4686, 0.2112],
    // The source card exposes the brand but does not show the merchant's full name.
    shop: '金士顿（Kingston）', category: '内存条',
    tags: ['金士顿', 'Kingston', 'FURY', '电脑内存'],
    specs: [{ name: '套装', values: ['双条装'] }],
  },
];
