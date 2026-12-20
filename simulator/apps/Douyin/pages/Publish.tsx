import { useContext, useRef, useState } from 'react';
import { useMediaItems } from '@/os/hooks/useMediaItems';
import { isSendableImage } from '@/ui/media/images';
import { Header, Page, Scroll, dismissKeyboard, ScrollMemory, ToastContext } from '../components';
import { useDouyinStore, EMPTY_CREATE_DRAFT } from '../state';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { PhotoWork, WorkClip, WorkPhoto } from '../media';
import { IcCamera, IcClose, IcImage } from '../res/icons';

export function CreateWorkPage() {
  const t = useDouyinStrings(), { bindTap } = useDouyinGestures();
  return <Page dark className="dy-create-page"><Header title={t.createWork}/><main className="dy-create-intro"><IcCamera size={52}/><p>{t.cameraHint}</p></main>
    <button className="dy-publish-primary" {...bindTap('douyin.create.album')}><IcImage/>{t.album}</button>
  </Page>;
}
export function WorkGalleryPage() {
  const videos = useMediaItems('video', true).filter(item => item.size > 0), photos = useMediaItems('image', true).filter(item => isSendableImage(item.path));
  const s = useDouyinStore(), d = s.createDraft || EMPTY_CREATE_DRAFT, t = useDouyinStrings(), { bindTap, bindAction } = useDouyinGestures();
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const count = d.kind === 'image' ? d.images.length : Number(!!d.media);
  const items = (filter === 'image' ? photos : filter === 'video' ? videos : [...photos, ...videos]).sort((a, b) => b.createdAt - a.createdAt);
  const select = (path: string, video: boolean) => video
    ? s.updateCreateDraft({ kind: 'video', media: d.kind === 'video' && d.media === path ? '' : path, images: [] })
    : s.updateCreateDraft({ kind: 'image', media: '', images: d.images.includes(path) ? d.images.filter(p => p !== path) : [...d.images, path].slice(0, 9) });
  return <Page className="dy-work-album"><Header title={t.album}><button className="dy-publish-inline" disabled={!count} {...bindTap('douyin.create.preview')}>{t.next}{count ? ` (${count})` : ''}</button></Header>
    <nav className="dy-work-filters" role="tablist">{(['all', 'image', 'video'] as const).map(type => <button role="tab" aria-selected={filter === type} key={type} onClick={() => setFilter(type)}>{type === 'all' ? t.allPhotos : type === 'image' ? t.photos : t.videos}</button>)}</nav>
    <Scroll><div className="dy-work-gallery">{items.map(item => {
      const selected = item.type === 'video' ? d.kind === 'video' && d.media === item.path : d.images.includes(item.path);
      return <button key={item.path} aria-label={item.name} aria-pressed={selected} disabled={item.type === 'image' && !selected && d.images.length >= 9}
        {...bindAction('douyin.create.media.select', { params: { path: item.path }, onTrigger: () => select(item.path, item.type === 'video') })}>
        {item.type === 'image' ? <WorkPhoto path={item.path} alt={item.name}/> : <WorkClip video={{ media: item.path }}/>}<span>{selected ? item.type === 'video' ? 1 : d.images.indexOf(item.path) + 1 : ''}</span><small>{item.type === 'video' ? '▶ ' : ''}{item.name}</small>
      </button>;
    })}</div>{!items.length && <p className="dy-empty">{t.notAvailable}</p>}</Scroll>
    <footer className="dy-work-selected"><p role="status">{count ? `${t.selected} ${count}${d.kind === 'image' ? '/9' : ''}` : t.chooseMediaHint}</p>
      <div>{(d.kind === 'video' && d.media ? [d.media] : d.images).map((path, i) => <div key={path}>{d.kind === 'image' ? <WorkPhoto path={path}/> : <WorkClip video={{ media: path }}/>}<b>{i + 1}</b><button aria-label={`${t.removeMedia} ${i + 1}`} onClick={() => select(path, d.kind === 'video')}><IcClose size={16}/></button></div>)}</div>
    </footer>
  </Page>;
}
export function WorkPreviewPage() {
  const d = useDouyinStore(s => s.createDraft || EMPTY_CREATE_DRAFT), t = useDouyinStrings(), { bindTap } = useDouyinGestures();
  const valid = d.kind === 'image' ? !!d.images.length : !!d.media;
  return <Page dark className="dy-work-preview"><Header title={t.preview}/><main>{d.kind === 'image' ? <PhotoWork images={d.images}/> : d.media && <WorkClip video={{ media: d.media }} active/>}</main>
    <button className="dy-publish-primary" disabled={!valid} {...bindTap('douyin.create.caption')}>{t.next}</button></Page>;
}
export function WorkCaptionPage() {
  const s = useDouyinStore(), d = s.createDraft || EMPTY_CREATE_DRAFT, t = useDouyinStrings(), { go, bindAction } = useDouyinGestures();
  const [error, setError] = useState(false), pending = useRef(false), memory = useContext(ScrollMemory), notify = useContext(ToastContext);
  const valid = d.kind === 'image' ? !!d.images.length : !!d.media;
  return <Page className="dy-work-caption"><Header title={t.publishWork}/><Scroll><div className="dy-work-description"><textarea aria-label={t.captionHint} placeholder={t.captionHint} value={d.caption} rows={6} data-action="douyin.create.caption.input" data-action-type="input" onChange={e => s.updateCreateDraft({ caption: e.target.value })}/><div>{d.kind === 'image' && d.images[0] ? <WorkPhoto path={d.images[0]}/> : d.media && <WorkClip video={{ media: d.media }}/>}</div></div><p className="dy-work-visibility">{t.publicWork}</p>{error && <p className="dy-publish-error" role="alert">{t.publishWorkFailed}</p>}</Scroll>
    <footer className="dy-publish-footer" data-keep-keyboard="true"><button {...bindAction('douyin.create.draft', { onTrigger: () => { dismissKeyboard(); go('douyin.create.draft', {}, { popTo: '/create', popToInclusive: true }); } })}>{t.saveDraft}</button>
      <button className="dy-publish-primary" disabled={!valid} {...bindAction('douyin.create.publish', { onTrigger: () => {
        if (pending.current) return; pending.current = true;
        const id = useDouyinStore.getState().publishWork();
        if (!id) { pending.current = false; setError(true); return; }
        dismissKeyboard(); memory.set('deck:home:home:::', 0); notify('published');
        go('douyin.create.finish', {}, { popTo: '/create', popToInclusive: true });
      } })}>{t.publishWork}</button></footer>
  </Page>;
}
