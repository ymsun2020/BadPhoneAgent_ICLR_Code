import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, ChevronRight, Home, MessageCircle, Plus, Search, ShoppingCart, User, Video, X } from 'lucide-react';
import { useTriggerGestures } from '../../os/hooks/useTriggerGestures';
import { BackDispatcher } from '../../os/BackDispatcher';
import { KeyboardService } from '../../os/keyboard/KeyboardService';
import { useLocale } from '../../os/locale';
import articleScreenshot from './assets/gaokao-source.png';
import southScreenshot from './assets/south-source.png';
export const useText = () => { const zh = useLocale() !== 'en'; return (cn: string, en: string) => zh ? cn : en; };
export function useActions() { const navigate = useNavigate(), { bindTap } = useTriggerGestures(); return { navigate, act: (id: string, fn: () => void) => bindTap<HTMLButtonElement>({ kind: 'action', id }, { onTrigger: fn }), link: (path: string, id = 'navigation.open', replace = false) => bindTap<HTMLButtonElement>(id, { onTrigger: () => { KeyboardService.hide(); navigate(path, { replace }); } }), back: bindTap<HTMLButtonElement>('system.back') }; }
export function Header({ title, children }: { title: string; children?: React.ReactNode ;}) { const t = useText(), { back } = useActions(); return <header className="tt-header"><button aria-label={t('返回', 'Back')} {...back}><ArrowLeft size={25} /></button><h1>{title}</h1>{children ?? <span />}</header>; }
export function Avatar({ name, color = '#dd8f78' }: { name: string; color?: string ;}) { const original = name === '古典古点点' ? { image: articleScreenshot, crop: '56 344 129 129' } : name === '南方网' ? { image: southScreenshot, crop: '946 349 245 247' } : null; return original ? <svg className="tt-avatar" viewBox={original.crop} role="img" aria-label={name}><image href={original.image} width="1260" height="2800" /></svg> : <span className="tt-avatar" style={{ background: color }}>{name[0]}</span>; }
export function RewardBadge() { return <svg className="tt-reward-badge" viewBox="174 135 130 132" aria-hidden="true"><image href={articleScreenshot} width="1260" height="2800" /></svg>; }
export function Tabs({ active = '/' }: { active?: string ;}) { const t = useText(), { link } = useActions(); return <nav className="tt-tabs" data-hide-on-keyboard>{[['/', t('首页', 'Home'), Home], ['/videos', t('视频', 'Videos'), Video], ['/rewards', t('赚钱', 'Rewards'), Bookmark], ['/shopping', t('商城', 'Shop'), ShoppingCart], ['/me', t('我的', 'Me'), User]].map(([path, label, Icon]) => { const I = Icon as typeof Home; return <button key={String(path)} className={active === path ? 'active' : ''} {...link(String(path), `tab.${path === '/' ? 'home' : String(path).slice(1)}`, true)}><I size={23} /><span>{String(label)}</span></button>; })}</nav>; }
export function usePanelBack(open: boolean, close: () => void) { useEffect(() => { if (!open) return; return BackDispatcher.register('toutiao.panel', () => { if (window.__OS__?.state.activeAppId !== 'toutiao') return false; close(); return true; }, 220); }, [open, close]); }
export function Sheet({ title, children, onClose, full = false }: { title: string; children: React.ReactNode; onClose: () => void; full?: boolean ;}) { const t = useText(); usePanelBack(true, onClose); return <div className="tt-overlay" onClick={onClose}><section className={`tt-sheet${full ? ' full' : ''}`} role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()}><header><h2>{title}</h2><button aria-label={t('关闭', 'Close')} onClick={onClose}><X size={23} /></button></header>{children}</section></div>; }
export function Empty({ children }: { children: React.ReactNode ;}) { return <p className="tt-empty">{children}</p>; }
export { Search, Plus, ChevronRight, MessageCircle };
