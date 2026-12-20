import { useState, type ButtonHTMLAttributes, type CSSProperties } from 'react';
import { useMediaItems } from '@/os/hooks/useMediaItems';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { isSendableImage } from './images';
import { useLocale } from '@/os/locale';
import './attachments.css';
type Binding = ButtonHTMLAttributes<HTMLButtonElement>;
export type ImageLabels = { imageAdd: string; imageRemove: string; imageGallery: string; imageDone: string; imageCancel: string; imageEmpty: string; imageUnavailable: string };
export function ImageStrip({images}: {images?: string[]}) {
 return <span className="attachment-images">{images?.map(path => <AsyncFsImage key={path} path={path} alt=""/>)}</span>;
}
export function ImageAttachmentEditor({images, labels, open, remove}: {images:string[];labels:ImageLabels;open:Binding;remove:(path:string)=>Binding}) {
 return <div className="attachment-editor" data-keep-keyboard="true"><button className="attachment-add" aria-label={labels.imageAdd} {...open}>▧ {labels.imageAdd}</button>{images.map(path=><div className="attachment-thumb" key={path}><AsyncFsImage path={path} alt=""/><button aria-label={labels.imageRemove} {...remove(path)}>×</button></div>)}</div>;
}
export function ImageAttachmentGallery({initial, labels, limit=9, accentColor='#1685eb', cancel, select, confirm}: {initial:string[];labels:ImageLabels;limit?:number;accentColor?:string;cancel:Binding;select:(path:string,toggle:()=>void)=>Binding;confirm:(paths:string[],fail:()=>void)=>Binding}) {
 const items=useMediaItems('image',true).filter(item=>isSendableImage(item.path));
 const [selected,setSelected]=useState(()=>[...new Set(initial)].slice(0,limit)),[failed,setFailed]=useState(false),[atLimit,setAtLimit]=useState(false);
 const en=useLocale()==='en';
 const toggle=(path:string)=>{
  setFailed(false);
  if(selected.includes(path)){setSelected(selected.filter(p=>p!==path));setAtLimit(false);}
  else if(limit===1){setSelected([path]);setAtLimit(false);}
  else if(selected.length<limit){setSelected([...selected,path]);setAtLimit(false);}
  else setAtLimit(true);
 };
 return <section className="attachment-page pt-10" data-status-bar-foreground="dark" style={{'--attachment-accent':accentColor} as CSSProperties}>
  <header><button type="button" {...cancel}>{labels.imageCancel}</button><strong>{labels.imageGallery}</strong><button type="button" className="attachment-confirm" {...confirm(selected,()=>setFailed(true))} disabled={!selected.length&&!initial.length}>{labels.imageDone}{selected.length?` (${selected.length})`:''}</button></header>
  <div className="attachment-selection-status" role="status" aria-live="polite">{atLimit?(en?`Select up to ${limit} photos. Deselect a photo to choose another.`:`最多选择 ${limit} 张照片，请先取消一张再选择。`):(en?`${selected.length} of ${limit} selected`:`已选择 ${selected.length}/${limit} 张`)}</div>
  {failed&&<p role="alert">{labels.imageUnavailable}</p>}
  <main data-scroll-container="attachments" data-scroll-direction="vertical"><div className="attachment-grid">{items.map(item=><button type="button" key={item.path} aria-label={item.name} aria-pressed={selected.includes(item.path)} {...select(item.path,()=>toggle(item.path))}><AsyncFsImage path={item.path} alt={item.name}/><span>{selected.includes(item.path)?selected.indexOf(item.path)+1:''}</span></button>)}</div>{!items.length&&<p>{labels.imageEmpty}</p>}</main>
 </section>;
}
