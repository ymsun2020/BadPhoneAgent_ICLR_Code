import React, { useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { MapPin, Star, PenLine } from 'lucide-react';
import { Header, MerchantImage, MerchantRow, useMtCopy } from '../components';
import { findMerchant, merchants } from '../data';
import { useMeituanNav } from '../navigation';
import { useMeituanStore } from '../state';

export function BranchesPage() {
  const t=useMtCopy();
  return <div className="mt-page"><Header title={t('适用门店','Eligible branches')}/><div className="mt-branch-heading">CoCo都可 · {t('全部门店','All branches')}</div><main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">{merchants.filter(m=>m.id.startsWith('coco')).map(m=><MerchantRow key={m.id} merchant={m}/>)}</main></div>;
}

export default function ShopPage() {
  const {id=''}=useParams();const [params]=useSearchParams();const tab=params.get('tab')||'deals';const shop=findMerchant(id);
  const t=useMtCopy();const {link,action}=useMeituanNav();const saved=useMeituanStore(s=>s.favorites.includes(id));const reviews=useMeituanStore(s=>s.reviews);
  useEffect(()=>{useMeituanStore.getState().visitMerchant(id);},[id]);
  if(!shop)return <div className="mt-page"><Header title={t('商家','Shop')}/><p className="mt-empty">{t('未找到该商家','Shop not found')}</p></div>;
  const own=reviews.filter(r=>r.merchantId===id);
  return <div className="mt-page mt-shop-page"><Header title={t('商家详情','Shop details')} right={<button aria-label={saved?t('取消收藏','Remove saved shop'):t('收藏商家','Save shop')} aria-pressed={saved} {...action('shop.favorite',()=>useMeituanStore.getState().toggleFavorite(id))}><Star size={22} fill={saved?'#ffcd00':'none'}/></button>}/><main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">
    <section className="mt-shop-intro"><MerchantImage merchant={shop}/><div><h2>{t(shop.name,shop.nameEn)}</h2><p><strong className="mt-orange">★ {shop.rating}</strong>　¥{shop.price}/{t('人','person')}</p><p>{t('营业中','Open')}　10:00–22:00</p></div></section>
    <p className="mt-shop-address"><MapPin size={17}/>{shop.address}<small>{shop.distance}</small></p>
    <nav className="mt-shop-tabs">{[['deals','团购','Deals'],['reviews','评价','Reviews'],['info','商家','About']].map(([key,cn,en])=><button key={key} className={tab===key?'active':''} {...link('shop.tab.select',`/shop/${id}?tab=${key}`,true)}>{t(cn,en)}</button>)}</nav>
    {tab==='info'?<section className="mt-card"><h3>{t('商家信息','Shop information')}</h3><p>{shop.address}</p><p>{t('营业时间','Hours')}: 10:00–22:00</p><p>{shop.tags.join(' · ')}</p></section>:tab==='reviews'?<><section className="mt-review-summary"><div><b>{shop.rating}</b><span>★★★★★</span><small>{t('用户评价','Customer reviews')}</small></div><button className="mt-outline-orange" {...link('shop.review.write',`/review/shop/${id}`)}><PenLine size={16}/>{t('去评价','Write review')}</button></section><div className="mt-review-filter">{t('全部评价','All reviews')} ({own.length+2})</div>{own.map(r=><article className="mt-card" key={r.id}><b>{r.anonymous?t('匿名用户','Anonymous'):r.author}</b><p className="mt-orange">{'★'.repeat(r.overall || r.product)}</p><p>{r.text}</p><div className="mt-review-images">{r.media.filter(m=>m.type==='image').map(m=><img key={m.id} src={m.uri} alt=""/>)}</div></article>)}{[t('店内整洁，服务很热情，下次还会再来。','A clean shop and friendly service.'),t('位置好找，整体体验不错。','Easy to find and a pleasant visit.')].map((text,i)=><article className="mt-card" key={i}><b>{t('附近的美食爱好者','Local food lover')} {i+1}</b><p className="mt-orange">★★★★★</p><p>{text}</p></article>)}</>:<section className="mt-card"><h3>{t('优惠团购','Group-buy offers')}</h3><div className="mt-deal"><MerchantImage merchant={shop}/><div><b>{shop.kind==='ktv'?t('欢唱套餐｜工作日3小时','Weekday karaoke · 3 hours'):shop.kind==='drink'?t('招牌饮品 2 选 1','Choice of signature drinks'):t('到店优惠套餐','In-store set menu')}</b><p className="mt-orange">¥{shop.price}</p><small>{t('随时退 · 过期自动退','Flexible refund')}</small></div></div><button className="mt-text-link" {...link('shop.reviews.open',`/shop/${id}?tab=reviews`,true)}>{t('查看用户评价','Read customer reviews')} ›</button></section>}
  </main><footer className="mt-shop-bottom"><button className="mt-orange-button" {...link('shop.review.write',`/review/shop/${id}`)}><PenLine size={18}/>{t('评价','Review')}</button></footer></div>;
}
