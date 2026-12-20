import { cdn } from '../../os/utils/cdn';
import nativeHome from './assets/home-products.png';
import nativeCars from './assets/car-products.png';
import type { Product } from './commerceState';
import {trajectoryProducts} from './trajectoryProducts';
const options=[{name:'颜色',values:['黑色','白色','蓝色']},{name:'存储容量',values:['256GB','512GB']}];
const item=(id:string,title:string,price:number,image:string,category:string):Product=>({id,title,price,originalPrice:Math.round(price*1.2),sales:12680,image,shop:`${category}京东自营旗舰店`,category,tags:[category,title],specs:[{name:'规格',values:['标准装','组合装']} ]});
export const products:Product[]=[
 {...item('iphone16pro','Apple/苹果 iPhone 16 Pro 256GB 全网通手机',596800,nativeHome,'手机'),crop:[.022,.197,.467,.208],shop:'酷选数码旗舰店',tags:['苹果手机','苹果17','iphone','iPhone16 Pro','手机数码'],specs:options},
 {...item('skincare','SK-II CRYBABY 神仙水联名礼盒',89900,nativeHome,'美妆'),crop:[.510,.197,.468,.239]},
 {...item('huawei','华为 HUAWEI 全网通大屏智能手机',79400,cdn('ebay/images/phone__huawei.jpg'),'手机'),specs:options},
 item('stationery','晨光文具套装 中性笔学生办公用品',1990,cdn('taobao/images/stationery.jpg'),'文具套装'),
 item('book','城市漫游 图书 生活阅读精选',2980,cdn('taobao/images/book.jpg'),'图书'),
 item('tea','八马茶叶 清香乌龙茶 礼盒装',6990,cdn('taobao/images/tea.jpg'),'茶叶'),
 item('nuts','三只松鼠每日坚果 独立包装',3990,cdn('taobao/images/nuts.jpg'),'坚果'),
 item('lamp','飞利浦护眼台灯 学习阅读灯',12900,cdn('ebay/images/lamp__philips.jpg'),'台灯'),
 item('headphones','Sony 蓝牙耳机 无线音乐耳机',29900,cdn('ebay/images/headphones__sony.jpg'),'蓝牙耳机'),
 item('bag','轻便通勤单肩包 简约日常背包',8900,cdn('ebay/images/bag__coach.jpg'),'单肩包'),
 item('luggage','旅行行李箱 20英寸登机箱',19900,cdn('ebay/images/luggage__samsonite.jpg'),'行李箱'),
 item('snack','三只松鼠零食大礼包',4990,cdn('taobao/images/snack.jpg'),'零食'),
 item('sneaker','Nike 轻便跑步鞋 日常运动鞋',26900,cdn('ebay/images/sneaker__nike.jpg'),'跑步鞋'),
 {...item('car-mat','博士伦TPE汽车脚垫 专车专配 防水防渗透',30300,nativeCars,'汽车用品'),crop:[.203,.302,.379,.170],shop:'博士伦汽车用品旗舰店'},
 ...trajectoryProducts,
];
export function searchProducts(list:Product[],q:string){const key=q.trim().toLowerCase().replace(/\s/g,'');return list.filter(p=>!key||[p.title,...p.tags].join('').toLowerCase().replace(/\s/g,'').includes(key));}
export const money=(cents:number)=>(cents/100).toFixed(2).replace(/\.00$/,'');
