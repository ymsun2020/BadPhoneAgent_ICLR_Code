import React from 'react';
import { Settings, Headphones, Star, Footprints, Ticket, Coins, ClipboardList, Clock, MessageSquare, CircleDollarSign, ChevronRight } from 'lucide-react';
import { MeituanIcon, Tabs, useMtCopy, Header, MerchantRow } from '../components';
import { useMeituanNav } from '../navigation';
import { useMeituanStore } from '../state';
import { merchants } from '../data';
import { useSearchParams } from 'react-router-dom';

export default function MePage() {
  const t=useMtCopy();const {link}=useMeituanNav();const user=useMeituanStore(s=>s.user);
  return <div className="mt-page mt-me-page"><main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">
    <header className="mt-me-header"><button className="mt-user" {...link('me.profile.open','/profile')}>{user.avatar?<img src={user.avatar} alt=""/>:<MeituanIcon size={43}/>}<strong>{user.nickname}</strong></button><button {...link('me.service.open','/messages')}><Headphones size={21}/><span>{t('客服','Support')}</span></button><button {...link('me.settings.open','/settings')}><Settings size={21}/><span>{t('设置','Settings')}</span></button></header>
    <section className="mt-member"><h2>♛ {t('黄金会员','Gold member')} <small>★ ☆ ☆ ☆ ☆</small></h2><p>{t('美好生活，每一天都有新惊喜','Enjoy something new every day')}</p><div>{[['🥤','惊喜多选1','Daily treat'],['🎫','免费升房','Hotel benefits'],['🛍️','每日领券','Daily coupons']].map(([icon,cn,en])=><button key={cn} {...link('me.benefits.open',cn==='免费升房'?'/membership/hotel':cn==='惊喜多选1'?'/membership':'/benefits')}><span>{icon}</span><b>{t(cn,en)}</b><small>{t('查看会员权益 ›','View benefits ›')}</small></button>)}</div></section>
    <section className="mt-shortcuts">{[[Star,'收藏','Saved','/saved'],[Footprints,'浏览记录','History','/saved?type=history'],[Ticket,'红包卡券','Coupons','/benefits'],[Coins,'美团币','Coins','/coins']].map(([Icon,cn,en,path])=>{const Glyph=Icon as typeof Star;return <button key={String(cn)} {...link('me.shortcut.open',String(path))}><Glyph size={22}/><span>{t(String(cn),String(en))}</span></button>;})}</section>
    <section className="mt-me-orders"><h2>{t('订单','Orders')}</h2><div>{[[ClipboardList,'全部订单','All orders','/orders'],[Clock,'待收货/使用','Pending','/orders?tab=pending'],[MessageSquare,'待评价','To review','/review-center'],[CircleDollarSign,'退款售后','Refunds','/orders?tab=refund']].map(([Icon,cn,en,path])=>{const Glyph=Icon as typeof Star;return <button key={String(cn)} {...link('me.orders.open',String(path))}><Glyph size={22}/><span>{t(String(cn),String(en))}</span></button>;})}</div></section>
    <section className="mt-wallet"><h2>{t('钱包','Wallet')}</h2><div>{[['1张','红包','Coupons','/benefits'],['未开通','美团月付','Monthly pay','/wallet/monthly'],['2笔','我的账单','My bills','/wallet/bills'],['0','我的卡奖励','Rewards','/wallet/rewards']].map(([value,cn,en,path])=><button key={cn} {...link('me.wallet.open',path)}><b>{value}</b><span>{t(cn,en)}</span></button>)}</div></section>
    <section className="mt-me-coupon"><h2>{t('神券 · 抢周末外卖半价券','Weekend offers')}</h2><div>{[13,11,40,11].map((n,i)=><span key={i}>¥<b>{n}</b><small>{t('优惠神券','Coupon')}</small></span>)}</div><button {...link('me.coupons.open','/benefits')}>{t('查看全部优惠','View all offers')}</button></section>
  </main><Tabs/></div>;
}

export function SavedPage() {
  const t=useMtCopy(); const [params]=useSearchParams(); const history=params.get('type')==='history';
  const ids=useMeituanStore(s=>history?s.browseHistory:s.favorites);
  return <div className="mt-page"><Header title={history?t('浏览记录','Recently viewed'):t('收藏','Saved shops')}/><main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">{ids.length?ids.map(id=>{const shop=merchants.find(item=>item.id===id);return shop?<MerchantRow key={id} merchant={shop}/>:null;}):<p className="mt-empty">{t('还没有记录，先去逛逛吧','No shops here yet')}</p>}</main></div>;
}
export function BenefitsPage() {
  const t=useMtCopy();const {link}=useMeituanNav();const coupons=useMeituanStore(s=>s.redeemedCoupons);
  return <div className="mt-page"><Header title={t('红包卡券','Coupons & benefits')}/><main className="mt-scroll mt-pad"><section className="mt-card"><h2>{t('新人美食券','Dining offer')}</h2><p>{t('满30元可用5元优惠券','¥5 off an order over ¥30')}</p><button className="mt-yellow" {...link('benefit.shops.open','/search?view=results')}>{t('查看适用商家','Browse shops')}</button></section>{coupons.map(c=><section key={c.id} className="mt-card"><h2>{t('美团币兑换券','Coin reward coupon')}</h2><p>{t(`满${c.minimum}元减${c.amount}元`,`¥${c.amount} off ¥${c.minimum}`)}</p><small>{t("已加入我的卡券","Saved to My coupons")}</small><button className="mt-yellow" {...link('benefit.shops.open','/search?view=results')}>{t('查看适用商家','Browse shops')}</button></section>)}</main></div>;
}
