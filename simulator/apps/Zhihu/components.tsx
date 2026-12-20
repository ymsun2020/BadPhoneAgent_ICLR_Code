import React,{useEffect} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {ArrowLeft,Home,MessageCircle,Plus,Sparkles,User,X} from 'lucide-react';
import {BackDispatcher} from '../../os/BackDispatcher';
import {KeyboardService} from '../../os/keyboard/KeyboardService';
import {useLocale} from '../../os/locale';
import {AsyncFsImage} from '../../os/components/AsyncFsImage';
export const useZh=()=>useLocale()!=='en';
export function useLink(){const navigate=useNavigate();return (path:string,replace=false)=>{KeyboardService.hide();document.activeElement instanceof HTMLElement&&document.activeElement.blur();navigate(path,{replace});};}
export function Header({title,right}:{title:string;right?:React.ReactNode}){const zh=useZh();return <header className="zh-header"><button aria-label={zh?'返回':'Back'} onClick={()=>BackDispatcher.handleBack()}><ArrowLeft/></button><h1>{title}</h1>{right??<span/>}</header>;}
export function Tabs(){const zh=useZh(),link=useLink(),location=useLocation();return <nav className="zh-tabs" data-hide-on-keyboard>{[['/',zh?'首页':'Home',Home],['/discover',zh?'直答':'Discover',Sparkles],['/compose',zh?'创作':'Create',Plus],['/messages',zh?'消息':'Messages',MessageCircle],['/me',zh?'我的':'Me',User]].map(([path,title,Icon])=>{const I=Icon as typeof Home;return <button key={String(path)} className={path===location.pathname?'active':''} aria-label={String(title)} data-trigger={path==='/compose'?'zhihu.compose.open':undefined} onClick={()=>link(String(path),path!=='/compose')}><span className={path==='/compose'?'zh-add':''}><I size={path==='/compose'?27:24}/></span>{path!=='/compose'&&<small>{String(title)}</small>}</button>;})}</nav>;}
export function Photo({src,alt=''}:{src:string;alt?:string}){return src.startsWith('/sdcard/')?<AsyncFsImage path={src} alt={alt}/>:<img src={src} alt={alt}/>;}
export function Sheet({title,children,onClose}:{title:string;children:React.ReactNode;onClose:()=>void}){const zh=useZh();useEffect(()=>BackDispatcher.register('zhihu.sheet',()=>{if(window.__OS__?.state.activeAppId!=='zhihu')return false;onClose();return true;},220),[onClose]);return <div className="zh-scrim" onClick={onClose}><section className="zh-sheet" role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()}><div className="zh-grip"/><header><strong>{title}</strong><button aria-label={zh?'关闭':'Close'} onClick={onClose}><X size={20}/></button></header>{children}</section></div>;}
