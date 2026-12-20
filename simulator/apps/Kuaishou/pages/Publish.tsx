import { useMediaItems } from '@/os/hooks/useMediaItems';
import { useRef, useState } from 'react';
import { Page, Header, Scroll, dismissKeyboard } from '../components';
import { useKuaishouStore, EMPTY_DRAFT } from '../state';
import { useKuaishouStrings } from '../hooks/useKuaishouStrings';
import { useKuaishouGestures } from '../hooks/useKuaishouGestures';
import { Clip, Photo } from '../media';
import { isSendableImage } from '@/ui/media/images';
import { IcImage, IcCamera, IcClose } from '../res/icons';

export function CreatePage() {
  const t = useKuaishouStrings(), s = useKuaishouStore(), { bindTap } = useKuaishouGestures();
  return <Page dark><Header title={t.camera}/><div className="ks-camera-space"><IcCamera size={45}/><p>{t.cameraHint}</p></div>
    <div className="ks-create-options">
      <button {...bindTap('kuaishou.create.gallery', { beforeTrigger: () => { if (!s.drafts.create?.kind) s.updateDraft('create', { kind: 'video', images: [] }); } })}><IcImage/>{t.album}</button>
      <span className="ks-shutter" aria-hidden="true"/>
      <button {...bindTap('kuaishou.create.text', { beforeTrigger: () => s.updateDraft('create', { kind: 'text', media: '', images: [] }) })}>{t.text}</button>
    </div>
  </Page>;
}

export function GalleryPage() {
  const videos = useMediaItems('video', true).filter(item => item.size > 0), photos = useMediaItems('image', true).filter(item => isSendableImage(item.path));
  const s = useKuaishouStore(), d = s.drafts.create || EMPTY_DRAFT, t = useKuaishouStrings(), { bindTap, bindAction } = useKuaishouGestures();
  const [tab, setTab] = useState<'all' | 'video' | 'image'>('all');
  const items = (tab === 'video' ? videos : tab === 'image' ? photos : [...videos, ...photos]).sort((a, b) => b.createdAt - a.createdAt);
  const count = d.kind === 'video' && d.media ? 1 : d.images.length;
  return <Page className="ks-album-page"><Header title={t.album}><button className="ks-primary" disabled={!count} {...bindTap('kuaishou.create.preview')}>{t.next}{count ? ` (${count})` : ''}</button></Header>
    <div className="ks-categories" role="tablist" aria-label={t.chooseMedia}>
      {(['all', 'video', 'image'] as const).map(type => <button key={type} role="tab" aria-selected={tab === type} aria-pressed={tab === type}
        {...bindAction('kuaishou.create.gallery.filter', { params: { type }, onTrigger: () => setTab(type) })}>{type === 'all' ? t.all : type === 'video' ? t.video : t.photo}</button>)}
    </div>
    <Scroll><div className="ks-gallery">{items.map(item => {
      const selected = item.type === 'video' ? d.kind === 'video' && d.media === item.path : d.images.includes(item.path);
      return <button aria-label={item.name} aria-pressed={selected} key={item.path} disabled={item.type === 'image' && !selected && d.images.length >= 9}
        {...bindAction(item.type === 'video' ? 'kuaishou.create.video.select.item' : 'kuaishou.create.photo.select.item', { params: { path: item.path }, onTrigger: () => {
          if (item.type === 'video') s.updateDraft('create', { media: selected ? '' : item.path, kind: 'video', images: [] });
          else { s.updateDraft('create', { kind: 'image', media: '' }); s.selectImage('create', item.path); }
        } })}>
        {item.type === 'video' ? <Clip path={item.path} paused/> : <Photo path={item.path} alt={item.name}/>}
        <span>{selected ? item.type === 'video' ? 1 : d.images.indexOf(item.path) + 1 : ''}</span>
        <small>{item.type === 'video' ? '▶ ' : ''}{item.name}</small>
      </button>;
    })}</div>{!items.length && <p className="ks-empty">{t.noContent}</p>}</Scroll>
    <div className="ks-album-footer"><p role="status">{count ? `${t.selected} ${count}${d.kind === 'image' ? '/9' : ''} · ${t.selectedHint}` : t.chooseMediaHint}</p>
      {count > 0 && <div className="ks-selected-media" data-scroll-container="selected-media" data-scroll-direction="horizontal">
        {(d.kind === 'video' && d.media ? [d.media] : d.images).map((path, index) => <div key={path}>
          {d.kind === 'video' ? <Clip path={path} paused/> : <Photo path={path}/>}<b>{index + 1}</b>
          <button aria-label={`${t.removePhoto} ${index + 1}`} {...bindAction('kuaishou.create.media.remove', { params: { path }, onTrigger: () => d.kind === 'video' ? s.updateDraft('create', { media: '' }) : s.selectImage('create', path) })}><IcClose size={15}/></button>
        </div>)}
      </div>}
    </div>
  </Page>;
}

export function TextPage() {
  const s = useKuaishouStore(), d = s.drafts.create || EMPTY_DRAFT, t = useKuaishouStrings(), { bindTap } = useKuaishouGestures();
  return <Page className="ks-text-editor"><Header/><textarea aria-label={t.text} placeholder={t.textHint} value={d.body} data-action="kuaishou.create.text.input" data-action-type="input" onChange={e => s.updateDraft('create', { body: e.target.value, kind: 'text' })}/><button className="ks-next" data-keep-keyboard="true" disabled={!d.body.trim()} {...bindTap('kuaishou.create.preview', { beforeTrigger: dismissKeyboard })}>{t.next}</button></Page>;
}

export function PreviewPage() {
  const s = useKuaishouStore(), d = s.drafts.create || EMPTY_DRAFT, t = useKuaishouStrings(), { bindTap, bindAction } = useKuaishouGestures();
  const [photoIndex, setPhotoIndex] = useState(0), preview = useRef<HTMLDivElement>(null);
  return <Page dark><Header title={t.preview}/><div className="ks-publish-preview">
    {d.kind === 'text' ? <div className="ks-text-cover">{d.body}</div> : d.kind === 'image' ? <>
      <div ref={preview} className="ks-photo-work" data-scroll-container="photos" data-scroll-direction="horizontal" onScroll={e => setPhotoIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>{d.images.map(path => <Photo key={path} path={path}/>)}</div>
      <span className="ks-photo-page-count">{photoIndex + 1}/{d.images.length}</span>
    </> : d.media && <Clip path={d.media}/>}
  </div>
    {d.kind === 'image' && <div className="ks-preview-dots">{d.images.map((path, index) => <button key={path} aria-label={`${t.photo} ${index + 1}`} aria-pressed={index === photoIndex} {...bindAction('kuaishou.create.preview.photo', { params: { index }, onTrigger: () => preview.current?.scrollTo({ left: index * preview.current.clientWidth, behavior: 'smooth' }) })}/>)}</div>}
    <button className="ks-primary ks-wide" {...bindTap('kuaishou.create.caption')}>{t.next}</button>
  </Page>;
}

export function CaptionPage() {
  const s = useKuaishouStore(), d = s.drafts.create || EMPTY_DRAFT, t = useKuaishouStrings(), { bindTap, go } = useKuaishouGestures();
  const [error, setError] = useState(false), [publishing, setPublishing] = useState(false), pending = useRef(false);
  return <Page className="ks-publish-page"><Header title={t.publishWork}/><Scroll>
    <div className="ks-caption-box"><textarea rows={5} aria-label={t.caption} placeholder={t.captionHint} value={d.body} data-action="kuaishou.create.caption.input" data-action-type="input" onChange={e => s.updateDraft('create', { body: e.target.value })}/>
      <div>{d.kind === 'text' ? <div className="ks-text-cover">{d.body}</div> : d.kind === 'image' ? <><Photo path={d.images[0]}/><span className="ks-caption-media-count">{d.images.length} {t.photo}</span></> : d.media && <Clip path={d.media} paused/>}</div>
    </div><div className="ks-caption-count" aria-live="polite">{d.body.length > 0 ? d.body.length : ''}</div>
    <div className="ks-setting-row">{t.allVisible}</div>
    {error && <p className="ks-publish-error" role="alert">{t.publishFailed}</p>}
  </Scroll><button className="ks-primary ks-wide" data-keep-keyboard="true" disabled={publishing || (d.kind === 'text' ? !d.body.trim() : d.kind === 'image' ? !d.images.length : !d.media)}
    {...bindTap('kuaishou.create.publish', { onTrigger: () => {
      if (pending.current) return;
      pending.current = true; setPublishing(true);
      const id = useKuaishouStore.getState().publish();
      if (id) { dismissKeyboard(); go('kuaishou.create.publish', { postId: id, source: '/me' }, { popTo: '/create', popToInclusive: true }); }
      else { pending.current = false; setPublishing(false); setError(true); }
    } })}>{publishing ? t.publishing : t.publishWork}</button></Page>;
}
