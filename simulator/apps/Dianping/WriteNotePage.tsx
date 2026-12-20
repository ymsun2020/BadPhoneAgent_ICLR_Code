import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { pickMedia } from '../../os/MediaService';
import { KeyboardService } from '../../os/keyboard/KeyboardService';
import { shops, shopTitle } from './data';
import { useDianpingStore } from './state';
import { Header, Photo, useDianpingActions, useZh } from './components';

export function WriteNotePage() {
  const zh=useZh(),{navigate,act}=useDianpingActions();
  const draft=useDianpingStore(s=>s.noteDraft),[error,setError]=useState('');
  const update=useDianpingStore.getState().setNoteDraft;
  const addPhotos=async()=>{
    KeyboardService.hide();
    const result=await pickMedia({type:'image',multiple:true,maxSelect:9-draft.images.length});
    if(!result.cancelled) update({images:[...draft.images,...result.selected.map(item=>item.path)].slice(0,9)});
  };
  const publish=()=>{
    const id=useDianpingStore.getState().publishNote();
    if(!id){setError(zh?'请添加照片、标题和正文':'Add photos, a title and some text');return;}
    KeyboardService.hide();navigate(`/note/${id}`,{replace:true});
  };
  return <div className="dp-page dp-write-page"><Header title={zh?'发布笔记':'Publish a note'} cancel/>
    <main className="dp-scroll dp-note-editor" data-scroll-container="main" data-scroll-direction="vertical">
      <div className="dp-attachments">{draft.images.map((src,index)=><div key={`${src}-${index}`}><Photo src={src}/><button aria-label={zh?'移除图片':'Remove photo'} onClick={()=>update({images:draft.images.filter((_,i)=>i!==index)})}><X size={14}/></button></div>)}{draft.images.length<9&&<button className="dp-add-photo" onClick={()=>void addPhotos()}><Plus/><span>{zh?'添加图片':'Add photos'}</span></button>}</div>
      <input aria-label={zh?'笔记标题':'Note title'} placeholder={zh?'添加标题，让大家更想看':'Add a title'} maxLength={30} value={draft.title} onChange={e=>update({title:e.target.value})}/>
      <textarea aria-label={zh?'笔记正文':'Note text'} placeholder={zh?'分享你的真实体验…':'Share your experience…'} maxLength={5000} value={draft.body} onChange={e=>update({body:e.target.value})}/>
      <label>{zh?'关联商户':'Place'}<select aria-label={zh?'关联商户':'Place'} value={draft.shopId} onChange={e=>update({shopId:e.target.value})}><option value="">{zh?'不关联商户':'No place selected'}</option>{shops.map(shop=><option key={shop.id} value={shop.id}>{shopTitle(shop)}</option>)}</select></label>
      <small>{draft.body.length}/5000 · {zh?'编辑内容自动保存到草稿箱':'Your draft is saved automatically'}</small>
      {error&&<p role="alert" className="dp-form-error">{error}</p>}
    </main><footer className="dp-publish-footer"><button onClick={()=>{KeyboardService.hide();navigate('/drafts');}}>{zh?'存草稿':'Save draft'}</button><button className="dp-orange" {...act('note.publish',publish)}>{zh?'发布':'Publish'}</button></footer>
  </div>;
}
