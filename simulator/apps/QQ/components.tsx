import {createContext,useContext,useLayoutEffect,useRef} from 'react';
import type {ReactNode} from 'react';
import {useLocation,useSearchParams} from 'react-router-dom';
import {KeyboardService} from '@/os/keyboard/KeyboardService';
import {useDarkMode} from '@/os/hooks/useDarkMode';
import {useQQGestures} from './hooks/useQQGestures';
import {useQQStrings} from './hooks/useQQStrings';
import {useQQStore} from './state';
import {Photo} from './media';
import {IcBack,IcMessage,IcContacts,IcDynamics,IcSearch,IcClose} from './res/icons';
import {Hash, UserRound, UserRoundPlus, LayoutGrid, Image, Bookmark, Folder, Wallet, Crown, Shirt, Settings, Moon, CalendarCheck, Smile, ChevronRight} from 'lucide-react';
import { StartGroupMenu } from './groups';
export const ScrollMemory=createContext(new Map<string,number>());
export function dismissKeyboard(){(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}
export function usePeople(){const user=useQQStore(s=>s.user),people=useQQStore(s=>s.people);return {...people,[user.id]:user};}
export function Avatar({id,large=false}:{id:string;large?:boolean}){const user=usePeople()[id];return user?<Photo path={user.avatar} className={`qq-avatar ${large?'large':''}`} alt={user.nickname}/>:null;}
export function Header({title,children,noBack=false}:{title?:string;children?:ReactNode;noBack?:boolean}){const t=useQQStrings(),{bindBack}=useQQGestures(),[q]=useSearchParams();return <header className="qq-header" inert={q.get('panel')==='account'}>{!noBack&&<button aria-label={t.back} {...bindBack()}><IcBack/></button>}<strong>{title}</strong>{children}</header>;}
export function Page({children,tabs=false,className=''}:{children:ReactNode;tabs?:boolean;className?:string}){const {isDark}=useDarkMode();return <section className={`qq-page pt-10 ${tabs?'qq-main-page':''} ${className}`} data-status-bar-foreground={isDark?'light':'dark'} data-navigation-bar-foreground={isDark?'light':'dark'}>{children}{tabs&&<Tabs/>}</section>;}
export function Scroll({children,className=''}:{children:ReactNode;className?:string}){const ref=useRef<HTMLDivElement>(null),memory=useContext(ScrollMemory),{pathname}=useLocation(),[q]=useSearchParams();useLayoutEffect(()=>{if(ref.current)ref.current.scrollTop=memory.get(pathname)||0;},[pathname,memory]);return <main ref={ref} inert={q.get('panel')==='account'} className={`qq-scroll ${className}`} data-scroll-container="main" data-scroll-direction="vertical" onScroll={e=>memory.set(pathname,e.currentTarget.scrollTop)}>{children}</main>;}
export function Tabs(){const t=useQQStrings(),{bindTap}=useQQGestures(),{pathname}=useLocation(),[q]=useSearchParams();return <nav inert={q.get('panel')==='account'||pathname==='/channels'&&['comments','share','photo'].includes(q.get('panel')||'')} className="qq-tabs" data-hide-on-keyboard>
<button aria-current={pathname==='/'?'page':undefined} {...bindTap('qq.tab.messages')}><IcMessage/>{t.messages}</button>
<button aria-current={pathname==='/channels'?'page':undefined} {...bindTap('qq.tab.channels')}><Hash/>{t.channels}</button>
<button aria-current={pathname==='/contacts'?'page':undefined} {...bindTap('qq.tab.contacts')}><IcContacts/>{t.contacts}</button>
<button aria-current={pathname==='/dynamics'?'page':undefined} {...bindTap('qq.tab.dynamics')}><IcDynamics/>{t.dynamics}</button></nav>;}
export function SearchButton(){const t=useQQStrings(),{bindTap}=useQQGestures();return <button className="qq-search-entry" {...bindTap('qq.search.open')}><IcSearch size={20}/>{t.search}</button>;}
export function MainHeader(){
 const s=useQQStore(),t=useQQStrings(),{bindTap}=useQQGestures(),{pathname}=useLocation();
 const title=pathname==='/contacts'?t.contacts:pathname==='/dynamics'?t.dynamics:pathname==='/channels'?t.channels:s.user.nickname;
 return <Header noBack><button className="qq-account-entry" aria-label={t.account} {...bindTap('qq.account.open',{params:{tab:pathname}})}><Avatar id={s.user.id}/></button><div className="qq-main-title">{title}{pathname==='/'&&<small>{t.online}</small>}</div>
 {pathname==='/contacts'?<button aria-label={t.addContact} {...bindTap('qq.service.open',{params:{title:t.addFriendGroup}})}><UserRoundPlus/></button>:pathname==='/dynamics'?<button aria-label={t.more} {...bindTap('qq.service.open',{params:{title:t.dynamics}})}><LayoutGrid/></button>:pathname==='/channels'?<><button aria-label={t.channelSearch} {...bindTap('qq.channel.search.open')}><IcSearch/></button><button aria-label={t.channelProfile} {...bindTap('qq.service.open',{params:{title:t.channelProfile}})}><UserRound/></button></>:<StartGroupMenu/>}</Header>;
}
export function AccountDrawer(){
 const [q]=useSearchParams(),t=useQQStrings(),s=useQQStore(),{bindTap,bindBack}=useQQGestures();
 if(q.get('panel')!=='account')return null;
 const entries=[[t.album,Image,'#efcd21'],[t.saved,Bookmark,'#1eb0df'],[t.files,Folder,'#1eb0df'],[t.wallet,Wallet,'#1eb0df'],[t.membership,Crown,'#ed6292'],[t.personalize,Shirt,'#ed6292']] as const;
 return <div className="qq-overlay qq-account-overlay"><aside className="qq-drawer" role="dialog" aria-modal="true" aria-label={t.account}>
 <div className="qq-account-top"><button {...bindTap('qq.service.open',{params:{title:t.checkIn}})}><CalendarCheck size={18}/>{t.checkIn}</button><button {...bindTap('qq.service.open',{params:{title:t.status}})}><Smile size={18}/>{t.status}</button><button className="qq-close" aria-label={t.close} {...bindBack()}><IcClose/></button></div>
 <div className="qq-account-body"><div className="qq-account-card"><button className="qq-account-identity" {...bindTap('qq.me.open')}><Avatar id={s.user.id} large/><div><h2>{s.user.nickname}</h2><p>{s.user.signature||t.signatureHint}</p></div></button><button className="qq-account-switch" {...bindTap('qq.service.open',{params:{title:t.accountSwitch}})}>{t.accountSwitch}</button></div>
 <div className="qq-account-services">{entries.map(([title,Icon,color])=><button key={title} {...bindTap('qq.service.open',{params:{title}})}><Icon color={color} size={24}/><span>{title}</span><ChevronRight size={18}/></button>)}</div></div>
 <footer className="qq-account-footer">{([[t.settings,Settings],[t.night,Moon]] as const).map(([title,Icon])=><button key={String(title)} {...bindTap('qq.service.open',{params:{title:String(title)}})}><Icon size={24}/>{String(title)}</button>)}</footer>
 </aside></div>;
}
