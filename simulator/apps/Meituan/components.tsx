import React from 'react';
import { ArrowLeft, Home, MessageCircle, ShoppingCart, Smile, Star, ChevronRight, PlaySquare } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLocale } from '../../os/locale';
import { useMeituanNav } from './navigation';
import type { Merchant } from './types';

export function MeituanIcon({ size = 48 }: { size?: number | string; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#ffdf00"/><path d="M18 39 15 18q-2-9 5-10 5 0 6 7l3 13 2-15q1-8 7-7 7 1 4 10l-3 15q12 5 12 15 0 11-18 12-17-2-15-19" fill="#fff"/><ellipse cx="40" cy="39" rx="5" ry="7" fill="#292924"/><circle cx="28" cy="35" r="2" fill="#292924"/><path d="M27 45q5 6 10 0" fill="none" stroke="#292924" strokeWidth="2"/></svg>;
}
export function useMtCopy() { const zh = useLocale() === 'zh-Hans'; return (cn: string, en: string) => zh ? cn : en; }
export function Header({ title, right, subtitle }: { title: string; right?: React.ReactNode; subtitle?: string }) {
  const { back } = useMeituanNav(); const t = useMtCopy();
  return <header className="mt-header"><div><button aria-label={t('返回', 'Back')} {...back()}><ArrowLeft size={23}/></button><h1>{title}</h1><span>{right}</span></div>{subtitle && <p>{subtitle}</p>}</header>;
}
export function Tabs() {
  const t = useMtCopy(); const { pathname } = useLocation(); const { link } = useMeituanNav();
  return <nav className="mt-tabs" data-hide-on-keyboard>{[
    ['/', '首页', 'Home', Home], ['/discover', '视频', 'Discover', PlaySquare], ['/messages', '小团', 'Assistant', MessageCircle], ['/cart', '购物车', 'Cart', ShoppingCart], ['/me', '我的', 'Me', Smile],
  ].map(([path, cn, en, Icon]) => { const Glyph = Icon as typeof Home; return <button key={String(path)} className={pathname === path ? 'active' : ''} {...link(`tab.${path === '/' ? 'home' : String(path).slice(1)}`, String(path), true)}><Glyph size={24}/><span>{t(String(cn), String(en))}</span></button>; })}</nav>;
}
export function MerchantImage({ merchant }: { merchant: Merchant }) {
  return merchant.image ? <img src={merchant.image} alt="" className="mt-merchant-image"/> : <span className="mt-merchant-image mt-merchant-symbol">{merchant.icon}</span>;
}
export function MerchantRow({ merchant }: { merchant: Merchant }) {
  const t = useMtCopy(); const { link } = useMeituanNav();
  return <button className="mt-merchant-row" {...link('merchant.open', `/shop/${merchant.id}`)}><MerchantImage merchant={merchant}/><div><h3>{t(merchant.name, merchant.nameEn)}</h3><p className="mt-orange">{'★'.repeat(Math.round(merchant.rating))} {merchant.rating} <small>¥{merchant.price}/{t('人', 'person')}</small></p><p>{merchant.address} <span>{merchant.distance}</span></p><span className="mt-label">{t('随时退 · 过期退', 'Flexible refunds')}</span></div><ChevronRight size={14}/></button>;
}
export function Stars({ name, value, onChange, faces = false }: { name: string; value: number; onChange: (n: number) => void; faces?: boolean }) {
  const t = useMtCopy(); const labels = [t('非常差','Poor'), t('不满意','Fair'), t('一般','Average'), t('满意','Good'), t('超赞','Excellent')];
  return <div className="mt-rating-row"><span>{name}</span><div role="group" aria-label={name}>{[1,2,3,4,5].map(score => <button key={score} aria-label={`${name} ${score}${t('星',' stars')}`} aria-pressed={value === score} data-action="review.rating.select" onClick={() => onChange(score)}>{faces ? <span className={score <= value ? '' : 'muted'}>{value ? ['😠','🙁','😐','🙂','😍'][value-1] : '🙂'}</span> : <Star size={23} fill={score <= value ? '#ffcf00' : '#e5e5e5'} stroke="none"/>}</button>)}</div><small>{value ? labels[value - 1] : t('评价','Rate')}</small></div>;
}
