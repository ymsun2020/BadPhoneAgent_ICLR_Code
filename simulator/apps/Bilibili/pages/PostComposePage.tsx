import { useState } from 'react';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { useBilibiliStore } from '../state';
import { useBilibiliStrings } from '../hooks/useBilibiliStrings';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';
import { IcClose, IcAdd, IcImage, IcUser } from '../res/icons';
import './PostCreate.css';
const dismiss = () => { (document.activeElement as HTMLElement|null)?.blur(); KeyboardService.hide(); };

export function PostComposePage(){
 const t=useBilibiliStrings(),s=useBilibiliStore(),{bindTap,bindBack,go}=useBilibiliGestures(),body=s.drafts.post||'',title=s.drafts['post:title']||'',images=s.imageDrafts?.post||[],[error,setError]=useState(false);
 const close=useBackWithFallback('/following?tab=all');
 const openPhotos=()=>bindTap('social.photos.open',{params:{returnTo:'editor'},beforeTrigger:dismiss});
 return <section className="bili-create bili-compose pt-10" data-status-bar-foreground="dark" data-navigation-bar-foreground="dark">
  <header data-keep-keyboard="true"><button aria-label={t.imageCancel} {...bindBack({onTrigger:()=>{dismiss();close();}})}><IcClose size={22}/></button><strong>{t.postDynamic}</strong><button className="bili-publish" disabled={!body.trim()&&!images.length} {...bindTap('social.publish.submit',{onTrigger:()=>{const published=s.publishPost();if(published){dismiss();go('social.publish.submit',{published}, {popTo:'/social/create',popToInclusive:true});}else setError(true);}})}>{t.postPublish}</button></header>
  <main data-scroll-container="main" data-scroll-direction="vertical">
   <textarea className="bili-post-body" aria-label={t.postBody} placeholder={t.postBody} value={body} data-action="social.body.input" data-action-type="input" onChange={e=>{setError(false);s.updateSocialDraft('post',e.target.value);}}/>
   {(images.length>0||title)&&<input className="bili-post-title" aria-label={t.postTitle} placeholder={t.postTitle} maxLength={20} value={title} data-action="social.title.input" data-action-type="input" onChange={e=>s.updateSocialDraft('post:title',e.target.value)}/>}
   <div className="bili-post-photos">{images.map(path=><div key={path}><AsyncFsImage path={path} alt={t.postPhotos}/><button aria-label={t.imageRemove} {...bindTap({kind:'action',id:'social.photo.remove'},{params:{path},onTrigger:()=>s.setImageDraft('post',images.filter(p=>p!==path))})}><IcClose size={16}/></button></div>)}{images.length<9&&<button className="bili-photo-add" aria-label={t.imageAdd} {...openPhotos()}><IcAdd size={28}/><span>{t.imageAdd}</span></button>}</div>
   <div className="bili-post-visibility"><span><IcUser size={14}/>{t.postPublic}</span></div>
   {error&&<p role="alert">{t.imageUnavailable}</p>}
  </main>
  <footer className="bili-compose-toolbar" data-keep-keyboard="true"><button aria-label={t.imageAdd} {...openPhotos()}><IcImage size={24}/><span>{t.postPhotos}</span></button><small>{images.length}/9</small></footer>
 </section>;
}
