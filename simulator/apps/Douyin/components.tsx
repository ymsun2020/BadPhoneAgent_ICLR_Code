import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { createContext, useContext, useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { getLocale, type Locale } from '@/os/locale';
import { useDouyinGestures } from './hooks/useDouyinGestures';
import { useDouyinStrings } from './hooks/useDouyinStrings';
import type { strings } from './res/strings';
import { useDouyinStore } from './state';
import type { DouyinUser } from './types';
import { BASE_USERS, allVideos } from './data';
import { CONTENT_IMAGES, CONTENT_VIDEOS } from '../Weibo/data/contentMedia';
import { IcBack, IcPlus, IcSearch } from './res/icons';
import street from '../Weibo/assets/street.jpg';
import tram from '../Weibo/assets/tram.jpg';
import cafe from '../Weibo/assets/cafe.png';
import desk from '../Weibo/assets/desk.png';
import noodles from '../Weibo/assets/noodles.jpg';
import dinner from '../Weibo/assets/dinner.jpg';
import cat from '../Weibo/assets/cat.png';
import basketball from '../Weibo/assets/basketball.png';
import streetVideo from '../Weibo/assets/street.mp4';
import tramVideo from '../Weibo/assets/tram.mp4';
import cafeVideo from '../Weibo/assets/cafe.mp4';
import deskVideo from '../Weibo/assets/desk.mp4';
import noodlesVideo from '../Weibo/assets/noodles.mp4';
import dinnerVideo from '../Weibo/assets/dinner.mp4';
import host from '../Wechat/assets/avatars/nearby_01.jpg';
export const IMAGES: Record<string, string> = { ...CONTENT_IMAGES, street, tram, cafe, desk, noodles, dinner, cat, basketball, host };
export const VIDEOS: Record<string, string> = { ...CONTENT_VIDEOS, street: streetVideo, tram: tramVideo, cafe: cafeVideo, desk: deskVideo, noodles: noodlesVideo, dinner: dinnerVideo };
export const ScrollMemory = createContext(new Map<string, number>());
export type ToastKey = keyof typeof strings;
export const ToastContext = createContext<(key: ToastKey) => void>(() => {});
export function dismissKeyboard() { (document.activeElement as HTMLElement | null)?.blur(); KeyboardService.hide(); }
export function useVideos() { const videos = useDouyinStore(s => s.videos); return allVideos(videos); }
export function useUsers() { const user = useDouyinStore(s => s.user); return { ...BASE_USERS, [user.id]: user }; }
const englishCount = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
export function count(value: number, locale: Locale = getLocale()) {
  return locale === 'en' ? englishCount.format(value) : value >= 10000 ? `${(value / 10000).toFixed(1)}万` : String(value);
}
export function MessageBody({ body }: { body: string }) {
  const t = useDouyinStrings();
  const glyphs: Record<string, [string, string]> = { '[奸笑]': ['😏', t.grin], '[微笑]': ['🙂', t.smile], '[捂脸]': ['🤦', t.laugh], '[爱心]': ['❤️', t.heart], '[赞]': ['👍', t.thumbsUp] };
  return <>{body.split(/(\[奸笑\]|\[微笑\]|\[捂脸\]|\[爱心\]|\[赞\])/).map((part, i) => glyphs[part] ? <span key={i} className="dy-inline-emoji" role="img" aria-label={glyphs[part][1]}>{glyphs[part][0]}</span> : part)}</>;
}
export function Avatar({ user, large = false }: { user: DouyinUser; large?: boolean }) { return user.avatar.startsWith('/') ? <AsyncFsImage path={user.avatar} alt={user.nickname} className={`dy-avatar ${large ? 'large' : ''}`}/> : <img loading="lazy" decoding="async" className={`dy-avatar ${large ? 'large' : ''}`} src={IMAGES[user.avatar] || IMAGES.street} alt={user.nickname}/>; }
export function Header({ title, children, noBack = false }: { title?: string; children?: ReactNode; noBack?: boolean }) {
  const { bindBack } = useDouyinGestures(), t = useDouyinStrings();
  return <header className="dy-header">{!noBack && <button className="dy-icon" aria-label={t.back} {...bindBack()}><IcBack size={24}/></button>}{title && <strong>{title}</strong>}{children}</header>;
}
export function Page({ children, dark = false, tabs = false, className = '', statusBarForeground }: { children: ReactNode; dark?: boolean; tabs?: boolean; className?: string; statusBarForeground?: 'light' | 'dark' }) {
  return <section className={`dy-page pt-10 ${dark ? 'dy-dark' : ''} ${className}`} data-status-bar-foreground={statusBarForeground || (dark ? 'light' : 'dark')} data-navigation-bar-foreground={dark ? 'light' : 'dark'}>{children}{tabs && <Tabs/>}</section>;
}
export function Scroll({ children, className = '', memoryKey }: { children: ReactNode; className?: string; memoryKey?: string }) {
  const ref = useRef<HTMLDivElement>(null), memory = useContext(ScrollMemory), loc = useLocation();
  const key = memoryKey || loc.pathname + loc.search;
  useLayoutEffect(() => { if (ref.current) ref.current.scrollTop = memory.get(key) || 0; }, [key, memory]);
  return <main ref={ref} className={`dy-scroll ${className}`} data-scroll-container="main" data-scroll-direction="vertical" onScroll={e => memory.set(key, e.currentTarget.scrollTop)}>{children}</main>;
}
export function Tabs() {
  const t = useDouyinStrings(), { bindTap } = useDouyinGestures(), { pathname } = useLocation();
  return <nav className="dy-tabs" data-hide-on-keyboard>
    <button className={pathname === '/' || pathname === '/live' ? 'active' : ''} {...bindTap('douyin.tab.home')}>{t.home}</button>
    <button className={pathname === '/friends' ? 'active' : ''} {...bindTap('douyin.tab.friends')}>{t.friends}</button>
    <button className="dy-create" aria-label={t.createWork} {...bindTap('douyin.create.open')}><IcPlus size={24}/></button>
    <button className={pathname === '/messages' ? 'active' : ''} {...bindTap('douyin.tab.messages')}>{t.messages}</button>
    <button className={pathname === '/me' ? 'active' : ''} {...bindTap('douyin.tab.me')}>{t.me}</button>
  </nav>;
}
export function FeedHeader({ live = false }: { live?: boolean }) {
  const [query] = useSearchParams(), following = !live && query.get('feed') === 'following';
  const t = useDouyinStrings(), { bindTap } = useDouyinGestures();
  return <header className="dy-feed-header"><span>{t.feedTop}</span><button className={live ? 'active' : ''} {...bindTap('douyin.tab.live')}>{t.live}</button><span>{t.nearby}</span><button className={following ? 'active' : ''} {...bindTap('douyin.feed.following')}>{t.following}</button><button className={!live && !following ? 'active' : ''} {...bindTap('douyin.tab.home')}>{t.recommend}</button><button className="dy-icon" aria-label={t.search} {...bindTap('douyin.search.open')}><IcSearch size={24}/></button></header>;
}
