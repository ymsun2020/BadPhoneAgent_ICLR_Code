import nativeHuawei from './assets/huawei-product.png';
import { products as goods } from '../JD/data';
import type { Product } from '../JD/commerceState';
export const products:Product[]=[
 ...Array.from({length:20},(_,i)=>({...goods[2],id:`huawei-${i+1}`,title:`【华为】nova7 SE手机 全网通 大屏智能手机 ${['幻夜黑','森林绿','银月星辉','仲夏紫'][i%4]}`,image:nativeHuawei,crop:[.26,.09,.72,.35] as [number,number,number,number],price:79400+i*1000,originalPrice:89900+i*1000,sales:178900-i*1200,shop:`${['真品数码科技','华为手机专营店','云端数码旗舰店','优选手机专营店'][i%4]}`,tags:['华为手机','华为','手机','nova'],specs:[{name:'机身颜色',values:['幻夜黑','森林绿','银月星辉','仲夏紫']},{name:'存储容量',values:['8GB+128GB','8GB+256GB']},{name:'套餐类型',values:['官方标配','保护套装']}]})),
 ...goods.filter(p=>!['huawei','iphone16pro'].includes(p.id)).map(p=>({...p,shop:p.shop.replace('京东自营',''),price:Math.round(p.price*.9),sales:50000+ p.sales})),
];
