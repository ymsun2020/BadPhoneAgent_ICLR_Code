import React, { useState } from 'react';
import { MapPin, MessageCircle, ScanLine, Search } from 'lucide-react';
import { useMeituanNav } from '../navigation';
import { merchants } from '../data';
import { Tabs, MerchantRow, useMtCopy } from '../components';
import { useMeituanStore } from '../state';
import { BackDispatcher } from '../../../os/BackDispatcher';
import { useEffect } from 'react';
import streetVideo from '../../Weibo/assets/street.mp4';
import foodVideo from '../../Weibo/assets/noodles.mp4';

const categories = [['🛵','外卖','Delivery'],['🍜','团购','Dining'],['🏨','酒店民宿','Hotels'],['🗺️','门票','Tickets'],['🎬','电影演出','Movies'],['🛍️','闪购','Groceries'],['🥟','美食','Food'],['🎡','休闲玩乐','Leisure'],['🎤','KTV','KTV'],['🛒','超市','Market'],['🍹','奶茶果汁','Drinks'],['💇','丽人','Beauty'],['🚕','打车','Taxi'],['🎟️','天天现金','Rewards'],['•••','更多','More']];
export default function HomePage() {
  const t = useMtCopy(); const { link } = useMeituanNav(); const [city, setCity] = useState(false);const selectedCity=useMeituanStore(s=>s.city);
  useEffect(()=>{if(city)return BackDispatcher.register('meituan.city',()=>{if(window.__OS__?.state.activeAppId!=='meituan')return false;setCity(false);return true;},220);},[city]);
  return <div className="mt-page"><header className="mt-home-header"><div><button aria-label={t('切换城市','Change city')} onClick={() => setCity(!city)}><MapPin size={12}/>{t(selectedCity==='上海'?'上海 · 淞南八村东区':selectedCity,selectedCity==='上海'?'Shanghai · Songnan':selectedCity==='北京'?'Beijing':'Hangzhou')} ›</button><button aria-label={t('消息','Messages')} {...link('home.messages.open','/messages')}><MessageCircle size={18}/></button><ScanLine size={18}/></div><button className="mt-home-search" {...link('home.search.open','/search')}><span>{t('搜索附近的美食和好店','Search food and local shops')}</span><b>{t('搜索','Search')}</b></button>{city && <div className="mt-city-panel">{(['上海','北京','杭州'] as const).map(name => <button key={name} onClick={() => {useMeituanStore.getState().setCity(name);setCity(false);}}>{name}</button>)}</div>}</header>
    <main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical"><div className="mt-categories">{categories.map(([icon,cn,en]) => <button key={cn} {...link('home.category.open', `/search?q=${encodeURIComponent(cn)}&view=results`)}><span>{icon}</span>{t(cn,en)}</button>)}</div>
      <section className="mt-coupons"><h2>{t('新人专享 限时超低价','New member offers')}</h2><div>{[[5,'外卖神券'],[8,'美食优惠'],[18,'酒店特惠'],[88,'休闲玩乐']].map(([price,label]) => <button key={label} {...link('home.offer.open','/search?view=results')}><small>{t(String(label),'Special offer')}</small><strong>¥{price}</strong><span>{t('立即查看','View offers')}</span></button>)}</div></section>
      {selectedCity!=='上海'&&<div className="mt-empty"><p>{t('该城市暂无可展示的商家','No shops are available in this city')}</p><button className="mt-text-link" onClick={()=>useMeituanStore.getState().setCity('上海')}>{t('切换到上海','Switch to Shanghai')}</button></div>}<div className="mt-home-feed">{(selectedCity==='上海'?merchants:[]).map(shop => <button key={shop.id} {...link('home.shop.open',`/shop/${shop.id}`)}>{shop.image ? <img src={shop.image} alt=""/> : <div className="mt-feed-symbol">{shop.icon}</div>}<p>{t(shop.name,shop.nameEn)}</p><span>¥<b>{shop.price}</b> <small>{t('随时退','Refundable')}</small></span></button>)}</div>
    </main><Tabs/>
  </div>;
}

export function DiscoverPage() {
  const t=useMtCopy();
  return <div className="mt-page"><header className="mt-simple-title">{t('视频 · 发现生活','Videos · Everyday discoveries')}</header><main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">{[[streetVideo,t('记录街头的日常','A walk around the neighborhood')],[foodVideo,t('热气腾腾的一碗面','A comforting bowl of noodles')]].map(([src,title])=><article className="mt-card" key={src}><video src={src} controls playsInline preload="metadata" style={{width:'100%',borderRadius:8,background:'#111'}}/><h3>{title}</h3></article>)}</main><Tabs/></div>;
}
