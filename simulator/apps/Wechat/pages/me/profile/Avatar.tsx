import './Avatar.css';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Check, MoreHorizontal } from 'lucide-react';
import { useMediaItems } from '@/os/hooks/useMediaItems';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { useAppStrings } from '@/os/useAppStrings';
import { BackDispatcher } from '@/os/BackDispatcher';
import { isSendableImage } from '@/ui/media/images';
import { WechatSmartImage } from '../../../components/WechatSmartImage';
import { useWechatStore } from '../../../state';

const copy = { title:'个人头像', photos:'所有照片', album:'从手机相册选择', cancel:'取消', save:'使用', done:'完成', more:'更多', empty:'暂无照片', unavailable:'图片不可用，请重新选择', select:'选择头像' };
const copyEn:Record<keyof typeof copy,string> = { title:'Profile Photo', photos:'All Photos', album:'Choose from Album', cancel:'Cancel', save:'Use Photo', done:'Done', more:'More', empty:'No photos', unavailable:'Photo unavailable. Choose another photo.', select:'Select profile photo' };

export function AvatarPage() {
  const t=useAppStrings(copy,copyEn), user=useWechatStore(s=>s.user), updateUser=useWechatStore(s=>s.updateUser);
  const back=useBackWithFallback('/my-profile-detail',true);
  const items=useMediaItems('image',true).filter(item=>isSendableImage(item.path));
  const [view,setView]=useState<'preview'|'menu'|'photos'>('preview');
  const [selected,setSelected]=useState<string|null>(null),[candidate,setCandidate]=useState<string|null>(null),[error,setError]=useState(false);
  const saving=useRef(false);
  useEffect(()=>BackDispatcher.register('wechat.profile.avatar',()=>{
    if(window.__OS__?.state.activeAppId!=='wechat')return false;
    if(view!=='preview'){setView('preview');setSelected(null);return true;}
    return false;
  },230),[view]);
  const save=()=>{
    if(!candidate||saving.current)return;
    if(!isSendableImage(candidate)){setError(true);return;}
    saving.current=true;updateUser({avatar:candidate});back();
  };
  return <section className={`wc-profile-avatar ${view==='photos'?'photos':''}`} role="region" aria-label={view==='photos'?t.photos:t.title} data-status-bar-foreground={view==='photos'?'dark':'light'} data-navigation-bar-foreground={view==='photos'?'dark':'light'}>
    <header><button aria-label={t.cancel} onClick={()=>{if(view==='photos'){setView('preview');setSelected(null);}else back();}}><ChevronLeft size={26}/></button><strong>{view==='photos'?t.photos:t.title}</strong>{view==='photos'?<button className="wc-avatar-primary" disabled={!selected} onClick={()=>{setCandidate(selected);setSelected(null);setError(false);setView('preview');}}>{t.done}</button>:<button aria-label={t.more} onClick={()=>setView('menu')}><MoreHorizontal size={25}/></button>}</header>
    {view==='photos'?<main className="wc-avatar-grid" data-scroll-container="avatarPhotos" data-scroll-direction="vertical">{items.map(item=><button key={item.path} aria-label={item.name} aria-pressed={selected===item.path} onClick={()=>setSelected(previous=>previous===item.path?null:item.path)}><WechatSmartImage src={item.path} alt={item.name}/><span>{selected===item.path&&<Check size={15}/>}</span></button>)}{!items.length&&<p>{t.empty}</p>}</main>:<main className="wc-avatar-preview"><WechatSmartImage src={candidate||user.avatar} alt={t.title}/></main>}
    {error&&<p className="wc-avatar-error" role="alert">{t.unavailable}</p>}
    {view!=='photos'&&candidate&&<footer><button className="wc-avatar-primary" onClick={save}>{t.save}</button></footer>}
    {view==='menu'&&<div className="wc-avatar-menu"><button className="wc-avatar-scrim" aria-label={t.cancel} onClick={()=>setView('preview')}/><div role="dialog" aria-modal="true" aria-label={t.more}><button onClick={()=>setView('photos')}>{t.album}</button><button onClick={()=>setView('preview')}>{t.cancel}</button></div></div>}
  </section>;
}
