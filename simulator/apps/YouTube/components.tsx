import { createContext, useContext, useEffect, useLayoutEffect, useRef } from 'react';
import type { ReactNode, Dispatch, SetStateAction } from 'react';
import { useLocation } from 'react-router-dom';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useYouTubeGestures } from './hooks/useYouTubeGestures';
import { useYouTubeStrings } from './hooks/useYouTubeStrings';
import { useYouTubeStore } from './state';

import { Photo, CLIPS, useVideoSource } from './media';
import { IcBack,IcHome,IcShorts,IcPlus,IcSubscriptions,IcSearch,IcLauncher,IcPlay,IcPause,IcClose } from './res/icons';
export interface Playback {id:string;position:number;paused:boolean}
export const Session = createContext<{playback:Playback;setPlayback:Dispatch<SetStateAction<Playback>>;scroll:Map<string,number>}>({playback:{id:'',position:0,paused:true},setPlayback:()=>{},scroll:new Map()});
export function dismissKeyboard(){(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}
export function useChannels(){const user=useYouTubeStore(s=>s.user),channels=useYouTubeStore(s=>s.channels);return {...channels,[user.id]:user};}
export function Avatar({id,large=false}:{id:string;large?:boolean}){const c=useChannels()[id];return c?<Photo path={c.avatar} alt={c.name} className={`yt-avatar ${large?'large':''}`}/>:null;}
export function Header({title,children,noBack=false}:{title?:string;children?:ReactNode;noBack?:boolean}){const t=useYouTubeStrings(),{bindBack}=useYouTubeGestures();return <header className="yt-header">{!noBack&&<button aria-label={t.back} {...bindBack({onTrigger:dismissKeyboard})}><IcBack/></button>}<strong>{title}</strong>{children}</header>;}
export function Brand(){return <span className="yt-brand"><IcLauncher size={33}/><b>YouTube</b></span>;}
export function Page({children,tabs=false,className=''}:{children:ReactNode;tabs?:boolean;className?:string}){return <section className={`yt-page pt-10 ${className}`} data-status-bar-foreground="light" data-navigation-bar-foreground="light">{children}{tabs&&<Tabs/>}</section>;}
export function Scroll({children,className=''}:{children:ReactNode;className?:string}){
 const ref=useRef<HTMLDivElement>(null),{scroll}=useContext(Session),loc=useLocation(),query=new URLSearchParams(loc.search);
 for(const k of ['panel','parentCommentId','reason','order'])query.delete(k);
 const key=loc.pathname+'?'+query.toString();
 useLayoutEffect(()=>{if(ref.current)ref.current.scrollTop=scroll.get(key)||0;},[key,scroll]);
 return <main ref={ref} className={`yt-scroll ${className}`} data-scroll-container="main" data-scroll-direction="vertical" onScroll={e=>scroll.set(key,e.currentTarget.scrollTop)}>{children}</main>;
}
export function Tabs(){
 const t=useYouTubeStrings(),{bindTap}=useYouTubeGestures(),{pathname}=useLocation(),home=pathname==='/',sub=pathname==='/subscriptions',shorts=pathname==='/shorts',me=pathname.startsWith('/me')||pathname==='/channel/me';
 return <nav className="yt-tabs" data-hide-on-keyboard>
 <button aria-label={t.home} aria-current={home?'page':undefined} disabled={home} {...bindTap('youtube.tab.home')}><IcHome fill={home?'currentColor':'none'}/><small>{t.home}</small></button>
 <button aria-label={t.shorts} aria-current={shorts?'page':undefined} disabled={shorts} {...bindTap('youtube.tab.shorts')}><IcShorts/><small>{t.shorts}</small></button>
 <button aria-label={t.create} {...bindTap('youtube.create.open')}><span className="yt-create-circle"><IcPlus size={30}/></span></button>
 <button aria-label={t.subscriptions} aria-current={sub?'page':undefined} disabled={sub} {...bindTap('youtube.tab.subscriptions')}><IcSubscriptions/><small>{t.subscriptions}</small></button>
 <button aria-label={t.me} aria-current={me?'page':undefined} disabled={pathname==='/me'} {...bindTap('youtube.tab.me')}><Avatar id="me"/><small>{t.me}</small></button>
 </nav>;
}
export function SearchButton(){const t=useYouTubeStrings(),{bindTap}=useYouTubeGestures();return <button aria-label={t.search} {...bindTap('youtube.search.open')}><IcSearch size={25}/></button>;}
export function MiniPlayer(){
 const {playback,setPlayback}=useContext(Session),{pathname}=useLocation(),t=useYouTubeStrings(),{bindTap,bindAction}=useYouTubeGestures(),v=useYouTubeStore(s=>s.videos[playback.id]);
 const source=useVideoSource(v?.media);
 const ref=useRef<HTMLVideoElement>(null),visible=!!v&&!pathname.startsWith('/watch/')&&pathname!=='/shorts'&&!pathname.startsWith('/me/edit')&&pathname!=='/create';
 useEffect(()=>{const el=ref.current;if(!el)return;if(playback.paused)el.pause();else void el.play().catch(()=>{});},[playback.paused,playback.id,visible]);
 if(!visible)return null;
 return <aside className="yt-mini" data-hide-on-keyboard>
  <button className="yt-mini-open" aria-label={v.title} {...bindTap('youtube.mini.open',{params:{videoId:v.id}})}><video key={v.id} ref={ref} src={source} muted loop playsInline onLoadedMetadata={()=>{if(ref.current)ref.current.currentTime=playback.position;}} onTimeUpdate={e=>{const position=e.currentTarget.currentTime;setPlayback(p=>p.id===v.id?{...p,position}:p);}}/></button>
  <button className="yt-mini-play" aria-label={playback.paused?t.play:t.pause} {...bindAction('youtube.mini.play.toggle',{onTrigger:()=>setPlayback(p=>({...p,paused:!p.paused}))})}>{playback.paused?<IcPlay size={20}/>:<IcPause size={20}/>}</button>
  <button className="yt-mini-close" aria-label={t.closePlayer} {...bindAction('youtube.mini.close',{onTrigger:()=>setPlayback({id:'',position:0,paused:true})})}><IcClose size={20}/></button>
 </aside>;
}
