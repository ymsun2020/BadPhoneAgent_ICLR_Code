import {createContext,useContext,useLayoutEffect,useRef} from 'react';
import type {ReactNode} from 'react';
import {useLocation} from 'react-router-dom';
import {KeyboardService} from '@/os/keyboard/KeyboardService';
import {useKuaishouGestures} from './hooks/useKuaishouGestures';
import {useKuaishouStrings} from './hooks/useKuaishouStrings';
import {useKuaishouStore} from './state';
import {Photo} from './media';
import {IcBack,IcSearch,IcPlus} from './res/icons';
export const ScrollMemory=createContext(new Map<string,number>());
export function dismissKeyboard(){(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}
export function usePeople(){const user=useKuaishouStore(s=>s.user),people=useKuaishouStore(s=>s.people);return {...people,[user.id]:user};}
export function Avatar({id,large=false}:{id:string;large?:boolean}){const user=usePeople()[id];return user?<Photo path={user.avatar} className={`ks-avatar ${large?'large':''}`} alt={user.nickname}/>:null;}
export function Header({title,children,noBack=false}:{title?:string;children?:ReactNode;noBack?:boolean}){const t=useKuaishouStrings(),{bindBack}=useKuaishouGestures();return <header className="ks-header">{!noBack&&<button aria-label={t.back} {...bindBack()}><IcBack size={27}/></button>}<strong>{title}</strong>{children}</header>;}
export function Page({children,tabs=false,className='',dark=false}:{children:ReactNode;tabs?:boolean;className?:string;dark?:boolean}){return <section className={`ks-page pt-10 ${dark?'dark':''} ${className}`} data-status-bar-foreground={dark?'light':'dark'} data-navigation-bar-foreground={dark?'light':'dark'}>{children}{tabs&&<Tabs/>}</section>;}
export function Scroll({children,className=''}:{children:ReactNode;className?:string}){const ref=useRef<HTMLDivElement>(null),memory=useContext(ScrollMemory),{pathname,search}=useLocation(),q=new URLSearchParams(search);q.delete('panel');const key=pathname+'?'+q.toString();useLayoutEffect(()=>{if(ref.current)ref.current.scrollTop=memory.get(key)||0;},[key,memory]);return <main ref={ref} className={`ks-scroll ${className}`} data-scroll-container="main" data-scroll-direction="vertical" onScroll={e=>memory.set(key,e.currentTarget.scrollTop)}>{children}</main>;}
export function Tabs(){const t=useKuaishouStrings(),{bindTap}=useKuaishouGestures(),{pathname}=useLocation();return <nav className="ks-tabs" data-hide-on-keyboard><button aria-current={pathname==='/'?'page':undefined} {...bindTap('kuaishou.tab.home')}>{t.home}</button><button aria-current={pathname==='/featured'?'page':undefined} {...bindTap('kuaishou.tab.featured')}>{t.featured}</button><button aria-label={t.create} {...bindTap('kuaishou.create.open')}><IcPlus/></button><button aria-current={pathname==='/messages'?'page':undefined} {...bindTap('kuaishou.tab.messages')}>{t.messages}</button><button aria-current={pathname==='/me'?'page':undefined} {...bindTap('kuaishou.tab.me')}>{t.me}</button></nav>;}
export function SearchButton(){const t=useKuaishouStrings(),{bindTap}=useKuaishouGestures();return <button aria-label={t.search} {...bindTap('kuaishou.search.open')}><IcSearch size={26}/></button>;}
