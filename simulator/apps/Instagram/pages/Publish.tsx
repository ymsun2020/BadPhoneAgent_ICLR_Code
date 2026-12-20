import { useMediaItems } from '@/os/hooks/useMediaItems';
import { isSendableImage } from '@/ui/media/images';
import { useContext, useState } from 'react';
import { Page, Header, Scroll, ScrollMemory, dismissKeyboard } from '../components';
import { Photo } from '../media';
import { PhotoCarousel } from '../components/PhotoCarousel';
import { useAppStrings } from '@/os/useAppStrings';
import { useInstagramStore } from '../state';
import { useInstagramGestures } from '../hooks/useInstagramGestures';
import { useInstagramStrings } from '../hooks/useInstagramStrings';
import { IcDown, IcPlus, IcPerson, IcImage } from '../res/icons';
export function Gallery({selected,onSelect,avatar=false}: {selected:string;onSelect:(path:string)=>void;avatar?:boolean}) {
 const items=useMediaItems('image'),t=useInstagramStrings(),{bindAction}=useInstagramGestures();
 return <><div className={`ig-gallery-preview ${avatar?'ig-avatar-preview':''}`}>{selected ? <Photo path={selected}/> : <div className="ig-empty">{t.selectPhoto}</div>}</div><div className="ig-gallery-label"><b>{t.recent}</b><IcDown size={18}/><span className="ig-push"><IcImage size={22}/></span></div><div className="ig-gallery">{items.map(item=><button key={item.path} className={selected===item.path?'selected':''} aria-label={item.name} aria-pressed={selected===item.path} {...(avatar ? bindAction('instagram.avatar.select.photo',{params:{path:item.path},onTrigger:()=>onSelect(item.path)}) : bindAction('instagram.media.select.photo',{params:{path:item.path},onTrigger:()=>onSelect(item.path)}))}><Photo path={item.path}/>{selected===item.path&&<b>1</b>}</button>)}</div>{!items.length&&<div className="ig-empty">{t.noPhotos}</div>}</>;
}
export function GalleryPage() {
 const s=useInstagramStore(),t=useInstagramStrings(),{bindTap,bindAction}=useInstagramGestures(),items=useMediaItems('image',true).filter(item=>isSendableImage(item.path));
 const c=useAppStrings({multiple:'选择多张',limit:'最多选择20张照片',selected:'已选择'}, {multiple:'Select multiple',limit:'Choose up to 20 photos',selected:'Selected'});
 const [multiple,setMultiple]=useState(s.postDraft.images.length>1),[limit,setLimit]=useState(false);
 const images=s.postDraft.images;
 const select=(path:string)=>{setLimit(false);if(!multiple){s.selectPhoto(path);return;}if(!images.includes(path)&&images.length>=20){setLimit(true);return;}s.setPostPhotos(images.includes(path)?images.filter(p=>p!==path):[...images,path]);};
 return <Page><Header title={t.newPost}><button className="ig-blue" disabled={!images.length} {...bindTap('instagram.create.preview')}>{t.next}</button></Header><Scroll>
  <div className="ig-gallery-preview">{images.length?<PhotoCarousel images={images}/>:<div className="ig-empty">{t.selectPhoto}</div>}</div>
  <div className="ig-gallery-label"><b>{t.recent}</b><span className="ig-push"/><button className={`ig-multiple ${multiple?'active':''}`} aria-pressed={multiple} {...bindAction('instagram.media.multiple.toggle',{onTrigger:()=>{if(multiple)s.setPostPhotos(images.slice(0,1));setMultiple(!multiple);setLimit(false);}})}><IcImage size={20}/>{c.multiple}</button></div>
  {limit&&<p role="alert" className="ig-gallery-error">{c.limit}</p>}
  <div className="ig-gallery">{items.map(item=><button key={item.path} className={images.includes(item.path)?'selected':''} aria-label={item.name} aria-pressed={images.includes(item.path)} {...bindAction('instagram.media.select.photo',{params:{path:item.path},onTrigger:()=>select(item.path)})}><Photo path={item.path}/>{images.includes(item.path)&&<b>{images.indexOf(item.path)+1}</b>}</button>)}</div>
  {!items.length&&<p className="ig-empty">{t.noPhotos}</p>}
 </Scroll><div className="ig-mode-label">{t.posts}{multiple&&` · ${c.selected} ${images.length}/20`}</div></Page>;
}
export function PreviewPage() {
 const s=useInstagramStore(),t=useInstagramStrings(),{bindTap}=useInstagramGestures();
 return <Page><Header title={t.preview}/><Scroll><div className="ig-edit-preview"><PhotoCarousel images={s.postDraft.images}/></div></Scroll><div className="ig-next-row"><Photo path={s.postDraft.images[0]} className="ig-preview-thumb"/><button className="ig-primary" disabled={!s.postDraft.images.length} {...bindTap('instagram.create.caption')}>{t.next} →</button></div></Page>;
}
export function CaptionPage() {
 const s=useInstagramStore(),t=useInstagramStrings(),{bindTap,go}=useInstagramGestures(),scrollMemory=useContext(ScrollMemory);
 return <Page><Header title={t.newPost}/><Scroll><div className="ig-caption-preview"><PhotoCarousel images={s.postDraft.images}/></div><textarea className="ig-caption-input" aria-label={t.caption} placeholder={t.caption} rows={4} value={s.postDraft.caption} data-action="instagram.post.caption.input" data-action-type="input" data-action-params={JSON.stringify({value:s.postDraft.caption})} onChange={e=>s.updateCaption(e.target.value)}/><div className="ig-compose-detail"><IcPerson size={22}/>{t.tagPeople}</div><div className="ig-compose-detail"><IcPlus size={22}/>{t.location}</div><div className="ig-compose-detail">{t.everyone}</div></Scroll><div className="ig-share-row" data-keep-keyboard="true"><button className="ig-primary" disabled={!s.postDraft.images.length} {...bindTap('instagram.post.publish',{onTrigger:()=>{const id=s.publish();if(id){dismissKeyboard();scrollMemory.delete('/');go('instagram.post.publish',{postId:id},{popTo:'/create',popToInclusive:true,mode:'push'});}}})}>{t.share}</button></div></Page>;
}
