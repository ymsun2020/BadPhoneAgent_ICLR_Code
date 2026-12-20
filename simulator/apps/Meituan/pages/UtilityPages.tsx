import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Header, Tabs, useMtCopy } from '../components';
import { useMeituanNav } from '../navigation';
import { useMeituanStore } from '../state';
import { setLocale, useLocale } from '../../../os/locale';

export default function UtilityPages(){
  const {pathname}=useLocation();const t=useMtCopy();const {link}=useMeituanNav();const user=useMeituanStore(s=>s.user);const locale=useLocale();
  const [question,setQuestion]=useState('');const [answer,setAnswer]=useState('');
  if(pathname==='/language')return <div className="mt-page"><Header title={t('语言设置','Language')}/><div className="mt-setting-group">{([['zh-Hans','简体中文'],['en','English']] as const).map(([value,label])=><button key={value} aria-pressed={locale===value} onClick={()=>setLocale(value)}>{label}<span>{locale===value?'✓':''}</span></button>)}</div></div>;
  if(pathname==='/account')return <div className="mt-page"><Header title={t('账号安全','Account security')}/><div className="mt-setting-group"><div className="mt-static-row">{t('美团号','Meituan ID')}<span>{user.account}</span></div><button {...link('account.profile','/profile')}>{t('个人信息','Personal information')} ›</button></div></div>;
  if(pathname==='/address')return <AddressPage/>;
  if(pathname.startsWith('/wallet/'))return <WalletPage/>;
  if(pathname==='/cart')return <div className="mt-page"><Header title={t('购物车','Cart')}/><main className="mt-scroll"><p className="mt-empty">{t('购物车空空的，去看看附近好店吧','Your cart is empty')}</p><button className="mt-yellow mt-inset" {...link('cart.browse','/search?view=results')}>{t('逛附近好店','Browse nearby shops')}</button></main><Tabs/></div>;
  return <div className="mt-page"><Header title={t('小团','Assistant')}/><main className="mt-scroll mt-pad"><section className="mt-card"><h3>{t('你好，我是小团','Hello, I’m Xiaotuan')}</h3><p>{t('可以查看订单、评价商家或寻找附近好店。','Find your orders, leave a review or discover nearby shops.')}</p><div className="mt-rider-tags">{[['/orders','我的订单','My orders'],['/review-center','待评价','To review'],['/search','找好店','Find shops']].map(([path,cn,en])=><button key={path} {...link('assistant.shortcut',path)}>{t(cn,en)}</button>)}</div></section>{question&&answer&&<><p className="mt-chat-question">{question}</p><section className="mt-card">{answer}</section></>}</main><form className="mt-assistant-form" onSubmit={e=>{e.preventDefault();if(question.trim())setAnswer(t('您可以通过上方快捷入口查看订单和评价；搜索页可以查找 CoCo、魅KTV 和附近商家。','Use the shortcuts above for orders and reviews, or Search for CoCo, Mei KTV and nearby shops.'));}}><input aria-label={t('向小团提问','Ask the assistant')} value={question} onChange={e=>{setQuestion(e.target.value);setAnswer('');}} placeholder={t('想找什么好店？','What are you looking for?')}/><button type="submit" disabled={!question.trim()}>{t('发送','Send')}</button></form><Tabs/></div>;
}

function WalletPage(){
  const {pathname}=useLocation();const t=useMtCopy();const {link}=useMeituanNav();const orders=useMeituanStore(s=>s.orders).filter(o=>o.status!=='unpaid');
  const bills=pathname.endsWith('/bills'),monthly=pathname.endsWith('/monthly');
  return <div className="mt-page"><Header title={bills?t('我的账单','My bills'):monthly?t('美团月付','Monthly pay'):t('我的卡奖励','Card rewards')}/><main className="mt-scroll mt-pad" data-scroll-container="main" data-scroll-direction="vertical">{bills?<>{orders.map(order=><button className="mt-card" style={{display:'block',width:'calc(100% - 16px)',textAlign:'left'}} key={order.id} {...link('wallet.bill.open',`/orders/${order.id}`)}><strong>{order.title}</strong><p>{order.date}</p><b>− ¥{order.amount.toFixed(2)}</b></button>)}{!orders.length&&<p className="mt-empty">{t('暂无账单','No bills yet')}</p>}</>:<section className="mt-card"><h2>{monthly?t('暂未开通月付','Monthly pay is not enabled'):t('暂无卡奖励','No card rewards')}</h2><p>{monthly?t('当前账号没有月付账单。','There are no monthly-pay bills on this account.'):t('获得的卡奖励将在这里显示。','Your card rewards will appear here.')}</p></section>}</main></div>;
}

function AddressPage(){
  const t=useMtCopy();const address=useMeituanStore(s=>s.deliveryAddress);const save=useMeituanStore(s=>s.saveAddress);const [draft,setDraft]=useState(address);
  return <div className="mt-page"><Header title={t('收货地址','Delivery address')}/><main className="mt-scroll mt-pad"><form className="mt-address-form" onSubmit={e=>{e.preventDefault();save(draft);}}>{([['name','联系人','Contact'],['phone','手机号','Phone'],['address','详细地址','Address']] as const).map(([field,cn,en])=><label key={field}>{t(cn,en)}<input value={draft[field]} onChange={e=>setDraft({...draft,[field]:e.target.value})} aria-label={t(cn,en)} type={field==='phone'?'tel':'text'}/></label>)}<button className="mt-yellow" type="submit" disabled={!draft.name.trim()||!/^\d{11}$/.test(draft.phone)||!draft.address.trim()}>{t('保存地址','Save address')}</button>{address.name&&address.name===draft.name&&address.phone===draft.phone&&address.address===draft.address&&<p role="status">{t('地址已保存','Address saved')}</p>}</form></main></div>;
}
