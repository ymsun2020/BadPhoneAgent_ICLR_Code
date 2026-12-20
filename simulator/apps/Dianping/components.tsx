import { AsyncFsImage } from '../../os/components/AsyncFsImage';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, ChevronRight, Heart, MapPin, MessageCircle, Plus, X } from 'lucide-react';
import { useLocale } from '../../os/locale';
import { BackDispatcher } from '../../os/BackDispatcher';
import { KeyboardService } from '../../os/keyboard/KeyboardService';
import { useTriggerGestures } from '../../os/hooks/useTriggerGestures';
import type { Shop } from './data';
import { shopTitle } from './data';

export const useZh = () => useLocale() !== 'en';
export function useDianpingActions() {
  const navigate = useNavigate();
  const { bindTap } = useTriggerGestures();
  const act = (id: string, callback: () => void, params?: Record<string, string | number>) => bindTap<HTMLButtonElement>({ kind: 'action', id }, { onTrigger: callback, params });
  const link = (path: string, id = 'navigation.open', replace = false) => bindTap<HTMLButtonElement>(id, { onTrigger: () => { KeyboardService.hide(); navigate(path, { replace }); } });
  const back = bindTap<HTMLButtonElement>('system.back');
  return { act, link, back, navigate };
}
export function Header({ title, children, cancel = false }: { title: string; children?: React.ReactNode; cancel?: boolean }) {
  const { back } = useDianpingActions(); const zh = useZh();
  return <header className="dp-header"><button aria-label={zh ? '返回' : 'Back'} {...back}>{cancel ? (zh ? '取消' : 'Cancel') : <ArrowLeft size={24}/>}</button><h1>{title}</h1>{children ?? <span/>}</header>;
}
export function Tabs({ active }: { active: string }) {
  const zh = useZh(); const { link } = useDianpingActions();
  return <nav className="dp-tabs" data-hide-on-keyboard>{[
    ['/', zh ? '首页' : 'Home', null], ['/map', zh ? '地图' : 'Nearby', null], ['/note/write', '+', Plus], ['/messages', zh ? '消息' : 'Messages', null], ['/me', zh ? '我的' : 'Me', null],
  ].map(([path, title, Icon]) => <button key={String(path)} className={`${path === active ? 'active' : ''} ${path === '/note/write' ? 'dp-tabs-add' : ''}`} {...link(String(path), `tab.${path === '/' ? 'home' : String(path).slice(1)}`, true)}>{Icon ? <Plus size={29}/> : String(title)}</button>)}</nav>;
}
export function ShopCard({ shop }: { shop: Shop }) {
  const { link } = useDianpingActions(); const zh = useZh();
  return <button className="dp-shop-card" data-shop-id={shop.id} {...link(`/shop/${shop.id}`, 'shop.open')}><img src={shop.image} alt=""/><div><h2>{shopTitle(shop)}</h2><p><span className="dp-stars">★★★★★</span><b>{shop.rating.toFixed(1)}</b><span>¥{shop.price}/{zh ? '人' : 'person'}</span></p><p className="muted">{shop.category} · {shop.area}<span>{shop.distance.toFixed(1)}km</span></p><small>{zh ? '点评榜单 · 附近人气好店' : 'Popular nearby'}</small><p className="dp-shop-desc">{zh ? '适合朋友聚会，发现身边的好味道' : 'A place to enjoy time with friends'}</p></div></button>;
}
export function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  const zh = useZh();
  useEffect(() => BackDispatcher.register('dianping.modal', () => { if (window.__OS__?.state.activeAppId !== 'dianping') return false; KeyboardService.hide(); onClose(); return true; }, 220), [onClose]);
  return <div className="dp-overlay" onClick={onClose}><section className="dp-modal" role="dialog" aria-modal="true" aria-label={title} onClick={event => event.stopPropagation()}><header><h2>{title}</h2><button aria-label={zh ? '关闭' : 'Close'} onClick={onClose}><X size={20}/></button></header>{children}</section></div>;
}
export function Empty({ children }: { children: React.ReactNode }) { return <p className="dp-empty">{children}</p>; }
export { Bookmark, ChevronRight, Heart, MapPin, MessageCircle };

export function Photo({src,className,alt=''}:{src:string;className?:string;alt?:string}){return src.startsWith('/sdcard/')?<AsyncFsImage path={src} className={className} alt={alt}/>:<img src={src} className={className} alt={alt}/>;}
