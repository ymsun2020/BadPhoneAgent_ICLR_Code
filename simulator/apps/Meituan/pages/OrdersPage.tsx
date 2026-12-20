import React from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Header, MerchantImage, useMtCopy } from '../components';
import { useMeituanStore } from '../state';
import { findMerchant } from '../data';
import { useMeituanNav } from '../navigation';
import type { Order } from '../types';

function OrderCard({order,center=false}:{order:Order;center?:boolean}) {
  const t=useMtCopy();const {link}=useMeituanNav();const shop=findMerchant(order.merchantId)!;
  return <article className={`mt-order-card ${center?'mt-center-card':''}`} data-order-id={order.id}><button className="mt-order-shop" {...link('order.shop.open',order.kind==='voucher'?'/branches/coco':`/shop/${shop.id}`)}><MerchantImage merchant={shop}/><strong>{t(shop.name,shop.nameEn)}</strong><ChevronRight size={13}/><span>{order.status==='reviewed'?t('已评价','Reviewed'):order.status==='unpaid'?t('待付款','Unpaid'):t('已完成','Completed')}</span></button>{!center&&<button className="mt-order-content" {...link('order.detail.open',`/orders/${order.id}`)}><MerchantImage merchant={shop}/><div><p>{order.title}</p><small>{t('下单','Ordered')}: {order.date}</small></div><b>¥{order.amount.toFixed(2)}</b></button>}{center&&<p className="mt-order-date">{order.date}</p>}<div className="mt-order-actions">{order.status==='completed'?<button className="mt-outline-orange" {...link('order.review.open',`/review/order/${order.id}`)}>{center?t('去评价','Rate now'):t('评价','Review')}</button>:order.status==='reviewed'?<button {...link('order.review.view','/review-center?tab=reviewed')}>{t('查看评价','View review')}</button>:<button {...link('order.voucher.shops','/branches/coco')}>{t('查看适用门店','Eligible branches')}</button>}</div></article>;
}
export default function OrdersPage() {
  const t=useMtCopy();const {link}=useMeituanNav();const [params]=useSearchParams();const tab=params.get('tab')||'all';const orders=useMeituanStore(s=>s.orders);
  const visible=orders.filter(order=>tab==='all'||tab==='unpaid'&&order.status==='unpaid'||tab==='review'&&order.status==='completed');
  return <div className="mt-page"><Header title={t('我的订单','My orders')}/><nav className="mt-order-tabs">{[['all','全部','All'],['unpaid','待付款','Unpaid'],['pending','待收货/使用','Pending'],['review','待评价','To review'],['refund','退款','Refunds']].map(([key,cn,en])=><button key={key} className={key===tab?'active':''} {...link('orders.tab.select',`/orders?tab=${key}`,true)}>{t(cn,en)}</button>)}</nav><main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">{visible.length?visible.map(order=><OrderCard key={order.id} order={order}/>):<p className="mt-empty">{t('暂无相关订单','No orders in this category')}</p>}</main></div>;
}
export function ReviewCenterPage() {
  const t=useMtCopy();const [params]=useSearchParams();const reviewed=params.get('tab')==='reviewed';const {link}=useMeituanNav();const orders=useMeituanStore(s=>s.orders);const reviews=useMeituanStore(s=>s.reviews);
  const pending=orders.filter(order=>order.status==='completed').sort((a,b)=>Number(b.kind==='retail')-Number(a.kind==='retail'));
  return <div className="mt-page"><Header title={t('评价中心','Review center')} right={<button className="mt-small-pill" {...link('reviews.mine.open','/review-center?tab=reviewed',true)}>{t('我的评价','My reviews')}</button>}/><div className="mt-center-banner">{t('记录每一次美好体验','Share your everyday experiences')}</div><div className="mt-center-heading"><button {...link('reviews.pending.open','/review-center',true)}>{t('全部待评价','To review')} ({pending.length})</button><button {...link('reviews.submitted.open','/review-center?tab=reviewed',true)}>{t('查看已评价','Reviewed')} ({reviews.length})</button></div><main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">{reviewed?reviews.length?reviews.map(review=><article className="mt-card" key={review.id}><h3>{t(findMerchant(review.merchantId)!.name,findMerchant(review.merchantId)!.nameEn)}</h3><p className="mt-orange">{'★'.repeat(review.overall||review.product||0)}</p><p>{review.text}</p><div className="mt-review-images">{review.media.filter(m=>m.type==='image').map(m=><img key={m.id} src={m.uri} alt={t('评价图片','Review photo')}/>)}</div></article>):<p className="mt-empty">{t('还没有发表评价','No reviews yet')}</p>:pending.map(order=><OrderCard key={order.id} order={order} center/>)}</main></div>;
}
export function OrderDetailPage() {
  const {id}=useParams();const t=useMtCopy();const {link}=useMeituanNav();const order=useMeituanStore(s=>s.orders.find(item=>item.id===id));
  if(!order)return <div className="mt-page"><Header title={t('订单详情','Order details')}/><p className="mt-empty">{t('订单不存在','Order not found')}</p></div>;
  const shop=findMerchant(order.merchantId)!;
  return <div className="mt-page"><Header title={t('订单详情','Order details')}/><main className="mt-scroll mt-pad" data-scroll-container="main" data-scroll-direction="vertical"><h2 className="mt-order-status">{order.status==='unpaid'?t('等待付款','Awaiting payment'):t('订单已完成','Order completed')}</h2><OrderCard order={order}/><section className="mt-card"><h3>{t('订单信息','Order information')}</h3><p>{t('订单编号','Order ID')}: {order.id}</p><p>{t('下单时间','Ordered')}: {order.date}</p><p>{t('实付金额','Total')}: ¥{order.amount.toFixed(2)}</p></section><button className="mt-yellow" {...link('order.merchant.open',`/shop/${shop.id}`)}>{t('进入店铺','Visit shop')}</button></main></div>;
}
