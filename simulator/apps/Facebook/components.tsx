import {createContext,useContext,useLayoutEffect,useRef,useEffect} from 'react';
import type {ReactNode} from 'react';
import {useLocation,useSearchParams} from 'react-router-dom';
import {KeyboardService} from '@/os/keyboard/KeyboardService';
import * as TimeService from '@/os/TimeService';
import {useFacebookGestures} from './hooks/useFacebookGestures';
import {useFacebookStrings} from './hooks/useFacebookStrings';
import {useFacebookStore,EMPTY_DRAFT} from './state';
import {Photo} from './media';
import {IcBack,IcClose,IcHome,IcReels,IcFriends,IcBell,IcPerson,IcMenu,IcPlus,IcSearch,IcComment} from './res/icons';
export const ScrollMemory=createContext(new Map<string,number>());
export function dismissKeyboard(){(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}
export function usePeople(){const people=useFacebookStore(s=>s.people),user=useFacebookStore(s=>s.user);return {...people,[user.id]:user};}
export function Avatar({id,className=''}:{id:string;className?:string}){const person=usePeople()[id];return person?<Photo path={person.avatar} alt={person.name} className={`fb-avatar ${className}`}/>:null;}
export function Page({children,tabs=false,className=''}:{children:ReactNode;tabs?:boolean;className?:string}){return <section className={`fb-page pt-10 ${className}`} data-status-bar-foreground="dark" data-navigation-bar-foreground="dark">{tabs&&<TopChrome/>}{children}</section>;}
export function Header({title,children,onCancel,close=false}:{title:string;children?:ReactNode;onCancel?:()=>void;close?:boolean}){const t=useFacebookStrings(),{bindBack}=useFacebookGestures();return <header className="fb-header"><button aria-label={t.back} {...bindBack({onTrigger:()=>{dismissKeyboard();onCancel?.();}})}>{close?<IcClose size={26}/>:<IcBack size={26}/>}</button><b>{title}</b>{children}</header>;}
export function Scroll({children,className=''}:{children:ReactNode;className?:string}){const ref=useRef<HTMLDivElement>(null),memory=useContext(ScrollMemory),loc=useLocation(),[q]=useSearchParams(),key=loc.pathname+':'+(q.get('category')||'');useLayoutEffect(()=>{if(ref.current)ref.current.scrollTop=memory.get(key)||0;},[key,memory]);return <main ref={ref} className={`fb-scroll ${className}`} data-scroll-container="main" data-scroll-direction="vertical" onScroll={e=>memory.set(key,e.currentTarget.scrollTop)}>{children}</main>;}
export function TopChrome(){
 const t=useFacebookStrings(),{bindTap}=useFacebookGestures(),{pathname}=useLocation();
 return <div className="fb-chrome" data-hide-on-keyboard>{pathname!=='/me'&&<header className="fb-brand-row"><button aria-label={t.menu} {...bindTap('facebook.menu.open')}><IcMenu size={28}/></button><strong>{t.brand}</strong><button aria-label={t.create} {...bindTap('facebook.create.open')}><IcPlus size={27}/></button><button aria-label={t.search} {...bindTap('facebook.search.open')}><IcSearch size={29}/></button><button aria-label={t.messages} {...bindTap('facebook.messages.open')}><IcComment size={28}/></button></header>}<nav className="fb-tabs">
 <button aria-label={t.home} aria-current={pathname==='/'?'page':undefined} {...bindTap('facebook.tab.home')}><IcHome size={29}/></button>
 <button aria-label={t.reels} aria-current={pathname==='/reels'?'page':undefined} {...bindTap('facebook.tab.reels')}><IcReels size={28}/></button>
 <button aria-label={t.friends} aria-current={pathname==='/friends'?'page':undefined} {...bindTap('facebook.tab.friends')}><IcFriends size={29}/></button>
 <button aria-label={t.notifications} aria-current={pathname==='/notifications'?'page':undefined} {...bindTap('facebook.tab.notifications')}><IcBell size={29}/></button>
 <button aria-label={t.me} aria-current={pathname==='/me'?'page':undefined} {...bindTap('facebook.tab.me')}><IcPerson size={29}/></button>
 </nav></div>;
}
export function Sheet({children,label,className='',onCancel}:{children:ReactNode;label:string;className?:string;onCancel?:()=>void}){const t=useFacebookStrings(),{bindBack}=useFacebookGestures();return <div className="fb-overlay"><button className="fb-scrim" aria-label={t.close} {...bindBack({onTrigger:()=>{dismissKeyboard();onCancel?.();}})}/><section className={`fb-sheet ${className}`} data-keep-keyboard="true" role="dialog" aria-modal="true" aria-label={label}><div className="fb-grabber"/>{children}</section></div>;}
export function useDraft(key:string,preserveOnUnmount=false){
 const draft=useFacebookStore(s=>s.drafts[key]||EMPTY_DRAFT);
 // A photo picker is a separate route. Leaving a composer to attach a photo must not discard its text.
 useEffect(()=>()=>{if(!preserveOnUnmount)useFacebookStore.getState().clearDraft(key);},[key,preserveOnUnmount]);
 return draft;
}
export function DateLabel({timestamp}:{timestamp:number}){const t=useFacebookStrings(),d=TimeService.fromTimestamp(timestamp);return <>{d.getMonth()+1}{t.dateSeparator}{d.getDate()}{t.daySuffix}</>;}
