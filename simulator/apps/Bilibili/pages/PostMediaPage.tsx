import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { useMediaItems } from '@/os/hooks/useMediaItems';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { isSendableImage } from '@/ui/media/images';
import { useBilibiliStore } from '../state';
import { useBilibiliStrings } from '../hooks/useBilibiliStrings';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';
import { IcClose, IcAdd, IcImage, IcAlignLeft } from '../res/icons';
import './PostCreate.css';

export function PostMediaPage(){
 const t=useBilibiliStrings(),{bindTap,bindBack,go}=useBilibiliGestures(),[query]=useSearchParams();
 const items=useMediaItems('image',true).filter(item=>isSendableImage(item.path));
 const [selected,setSelected]=useState(()=>useBilibiliStore.getState().imageDrafts?.post||[]),[error,setError]=useState(''),[preview,setPreview]=useState(false);
 const editing=query.get('returnTo')==='editor';
 const close=useBackWithFallback(editing?'/social/create/edit':'/?tab=recommend');
 const returnToEditor=useBackWithFallback('/social/create/edit',true);
 const proceed=()=>{if(!useBilibiliStore.getState().setImageDraft('post',selected)){setError(t.imageUnavailable);return;}if(editing)returnToEditor();else go('social.compose.open');};
 const openText=()=>{useBilibiliStore.getState().setImageDraft('post',[]);go('social.compose.open');};
 const toggle=(path:string)=>{setError('');if(!selected.includes(path)&&selected.length>=9){setError(t.imageLimit);return;}setSelected(prev=>prev.includes(path)?prev.filter(p=>p!==path):[...prev,path]);};
 return <section className="bili-create bili-media pt-10" data-status-bar-foreground="light" data-navigation-bar-foreground="light">
  <header><button aria-label={t.imageCancel} {...bindBack({onTrigger:close})}><IcClose size={22}/></button><strong>{t.postRecent}</strong><button className="bili-pink-text" disabled={!editing&&!selected.length} {...bindTap('social.compose.open',{onTrigger:proceed})}>{editing?t.imageDone:t.postNext}{` (${selected.length})`}</button></header>
  <div className="bili-media-heading"><span><IcImage size={17}/>{t.postPhotos}</span><small>{selected.length}/9</small></div>
  {error&&<p className="bili-media-error" role="alert">{error}</p>}
  <main data-scroll-container="main" data-scroll-direction="vertical"><div className="bili-media-grid">{items.map(item=><button key={item.path} aria-label={item.name} aria-pressed={selected.includes(item.path)} {...bindTap({kind:'action',id:'social.photos.select.item'},{params:{path:item.path},onTrigger:()=>toggle(item.path)})}><AsyncFsImage path={item.path} alt={item.name}/><span>{selected.includes(item.path)?selected.indexOf(item.path)+1:<IcAdd size={12}/>}</span></button>)}</div>{!items.length&&<p className="bili-media-empty">{t.imageEmpty}</p>}</main>
  <footer className="bili-media-actions"><button disabled={!selected.length} onClick={()=>setPreview(true)}>{t.imagePreview} ({selected.length})</button>{!editing&&<button className="bili-text-entry" {...bindTap('social.compose.open',{onTrigger:openText})}><IcAlignLeft size={18}/>{t.postTextMode}</button>}</footer>
  {preview&&<div className="bili-media-preview" role="dialog" aria-modal="true" aria-label={t.imagePreview}><header><button aria-label={t.imageCancel} onClick={()=>setPreview(false)}><IcClose size={22}/></button><strong>{t.imagePreview} ({selected.length})</strong></header><main>{selected.map((path,i)=><figure key={path}><AsyncFsImage path={path} alt={`${t.postPhotos} ${i+1}`}/><figcaption>{i+1}/{selected.length}</figcaption></figure>)}</main><footer><button onClick={()=>setPreview(false)}>{t.imageDone}</button></footer></div>}
 </section>;
}
