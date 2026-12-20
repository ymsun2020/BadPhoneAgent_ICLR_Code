import { createContext, useContext, useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useDarkMode } from '@/os/hooks/useDarkMode';
import { useLocation, useSearchParams } from 'react-router-dom';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useInstagramGestures } from './hooks/useInstagramGestures';
import { useInstagramStrings } from './hooks/useInstagramStrings';
import { useInstagramStore } from './state';
import { PEOPLE } from './data';
import { Photo } from './media';
import { IcBack, IcHome, IcReels, IcSend, IcSearch } from './res/icons';
export const ScrollMemory = createContext(new Map<string, number>());
export function dismissKeyboard() { (document.activeElement as HTMLElement | null)?.blur(); KeyboardService.hide(); }
export function usePeople() { const user = useInstagramStore(s => s.user); return {...PEOPLE, [user.id]: user}; }
export function Avatar({id, large = false}: {id: string; large?: boolean}) { const user = usePeople()[id]; return user ? <Photo path={user.avatar} className={`ig-avatar ${large ? 'large' : ''}`} alt={user.name}/> : null; }
export function Header({title, children, noBack = false}: {title?: string; children?: ReactNode; noBack?: boolean}) {
 const t = useInstagramStrings(), {bindBack} = useInstagramGestures();
 return <header className="ig-header">{!noBack && <button className="ig-icon" aria-label={t.back} {...bindBack({onTrigger:dismissKeyboard})}><IcBack size={26}/></button>}<strong>{title}</strong>{children}</header>;
}
export function Page({children, tabs = false, className = ''}: {children: ReactNode; tabs?: boolean; className?: string}) { const {isDark}=useDarkMode(); return <section className={`ig-page pt-10 ${className}`} data-status-bar-foreground={isDark ? "light" : "dark"} data-navigation-bar-foreground={isDark ? "light" : "dark"}>{children}{tabs && <Tabs/>}</section>; }
export function Scroll({children, className = ''}: {children: ReactNode; className?: string}) {
 const ref = useRef<HTMLDivElement>(null), memory = useContext(ScrollMemory), loc = useLocation(), key = loc.pathname, [q]=useSearchParams();
 useLayoutEffect(() => { if (ref.current) ref.current.scrollTop = memory.get(key) || 0; }, [key,memory]);
 return <main inert={q.has("panel") ? true : undefined} ref={ref} className={`ig-scroll ${className}`} data-scroll-container="main" data-scroll-direction="vertical" onScroll={e => memory.set(key,e.currentTarget.scrollTop)}>{children}</main>;
}
export function Tabs() {
 const t = useInstagramStrings(), {bindTap} = useInstagramGestures(), {pathname} = useLocation(), [q]=useSearchParams();
 return <nav className="ig-tabs" data-hide-on-keyboard inert={q.has("panel") ? true : undefined}>
  <button aria-label={t.home} aria-current={pathname === '/' ? 'page' : undefined} {...bindTap('instagram.tab.home')}><IcHome active={pathname === '/'}/></button>
  <button aria-label={t.reels} aria-current={pathname === '/reels' ? 'page' : undefined} {...bindTap('instagram.tab.reels')}><IcReels size={26} active={pathname === "/reels"}/></button>
  <button aria-label={t.messages} aria-current={pathname === '/messages' ? 'page' : undefined} {...bindTap('instagram.tab.messages')}><IcSend size={27} fill={pathname === "/messages" ? "currentColor" : "none"}/></button>
  <button aria-label={t.explore} aria-current={pathname === '/explore' ? 'page' : undefined} {...bindTap('instagram.tab.explore')}><IcSearch size={28} strokeWidth={pathname === "/explore" ? 3 : 2}/></button>
  <button aria-label={t.me} aria-current={pathname === '/me' ? 'page' : undefined} {...bindTap('instagram.tab.me')}><Avatar id="me"/></button>
 </nav>;
}
