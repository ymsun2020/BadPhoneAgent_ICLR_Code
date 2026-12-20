import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as MediaService from '@/os/MediaService';
import { initFileSystem } from '@/os/FileSystemService';
import { Photo } from '../components/Photo';
import { commentDraftKey, useRedBookStore } from '../state';
import { useRedBookStrings } from '../hooks/useRedBookStrings';
import { useRedBookGestures } from '../hooks/useRedBookGestures';
import { IcNavBack, IcCheck } from '../res/icons';

const galleryItems = () => MediaService.getMediaItems({type: 'image'}).sort((a, b) => b.createdAt - a.createdAt);

export function MediaPickerPage() {
  const [q] = useSearchParams(), t = useRedBookStrings(), {bindTap, bindBack, go, back} = useRedBookGestures();
  const target = q.get('target'), noteId = q.get('noteId') || '', replyTo = q.get('replyTo') || '', chatId = q.get('chatId') || '';
  const preview = q.get('panel') === 'preview', draftKey = commentDraftKey(noteId, replyTo);
  const [items, setItems] = useState(galleryItems);
  useEffect(() => {
    let mounted = true;
    void initFileSystem().then(() => { if (mounted) setItems(galleryItems()); });
    return () => { mounted = false; };
  }, []);
  const [selected, setSelected] = useState<string[]>(() => {
    const s = useRedBookStore.getState();
    return target === 'post' ? [...s.imagePostDraft.images] : target === 'comment' ? [...(s.mediaDrafts[draftKey]?.images || [])] : [];
  });
  const [original, setOriginal] = useState(false), [error, setError] = useState(false), submitted = useRef(false);
  const active = q.get('image') || selected[0];
  const confirm = () => {
    if (submitted.current || !selected.length) return;
    submitted.current = true;
    const s = useRedBookStore.getState();
    if (target === 'chat') {
      if (!s.sendImages(chatId, selected, original)) {submitted.current = false; setError(true); return;}
      back(preview ? 2 : 1);
    } else if (target === 'comment') {
      s.updateMediaDraft(draftKey, {images: selected});
      if (q.get('returnTo') === 'composer') back(preview ? 2 : 1);
      else go('media.comment.return', {id: noteId, replyTo}, {popTo: '/media', popToInclusive: true});
    } else if (target === 'post') {
      s.updateImagePostDraft({images: selected});
      if (q.get('returnTo') === 'edit') back(preview ? 2 : 1);
      else go('publish.images.preview.open');
    } else {submitted.current = false; setError(true);}
  };
  const select = (path: string) => { const options = {params: {path}, onTrigger: () => setSelected(paths => paths.includes(path) ? paths.filter(p => p !== path) : paths.length < 9 ? [...paths, path] : paths)}; return target === 'post' ? bindTap({kind: 'action', id: 'media.post.photo.select.item'}, options) : target === 'comment' ? bindTap({kind: 'action', id: 'media.comment.photo.select.item'}, options) : bindTap({kind: 'action', id: 'media.chat.photo.select.item'}, options); };
  const confirmBinding = target === 'post' ? bindTap({kind:'action',id:'media.post.confirm.submit'}, {onTrigger:confirm}) : target === 'comment' ? (preview ? bindTap({kind:'action',id:'media.comment.preview.confirm.submit'}, {onTrigger:confirm}) : bindTap({kind:'action',id:'media.comment.confirm.submit'}, {onTrigger:confirm})) : (preview ? bindTap({kind:'action',id:'media.chat.preview.confirm.submit'}, {onTrigger:confirm}) : bindTap({kind:'action',id:'media.chat.confirm.submit'}, {onTrigger:confirm}));
  return <div className="rb-media-page" data-status-bar-foreground="light" data-navigation-bar-foreground="light">
    <header className="rb-header"><button aria-label={t.cancel} {...bindBack()}><IcNavBack size={25}/></button><b>{preview ? t.media_preview : t.media_all}</b><span>{selected.length ? `${selected.length}/9` : ''}</span></header>
    {preview ? <div className="rb-large-photo"><Photo src={active} alt={t.media_photo}/></div> : <>
      <div className="rb-gallery-tabs"><b>{t.media_all}</b><span>{t.media_photos}</span></div>
      <div className="rb-gallery" data-scroll-container="main" data-scroll-direction="vertical">
        <div className="rb-gallery-grid">{items.map(item => <button key={item.path} aria-label={item.name} aria-pressed={selected.includes(item.path)} {...select(item.path)}>
          <Photo src={item.path} alt={item.name}/><i className={selected.includes(item.path) ? 'selected' : ''}>{selected.includes(item.path) ? selected.indexOf(item.path) + 1 : ''}</i>
        </button>)}</div>
        {!items.length && <p className="rb-empty">{t.media_empty}</p>}
      </div></>}
    {error && <p role="alert">{t.media_invalid}</p>}
    <footer className="rb-media-footer">
      {!preview && target !== 'post' && <button disabled={!selected.length} {...bindTap('media.preview.open', {params: {image: selected[0] || ''}})}>{t.media_preview}</button>}
      {target === 'chat' && <button aria-pressed={original} {...(preview ? bindTap({kind:'action',id:'media.chat.preview.original.toggle'}, {onTrigger:()=>setOriginal(!original)}) : bindTap({kind:'action',id:'media.chat.original.toggle'}, {onTrigger:()=>setOriginal(!original)}))}>{original ? <IcCheck size={18}/> : '○'} {t.media_original}</button>}
      <button className="rb-primary" disabled={!selected.length} {...confirmBinding}>{target === 'chat' ? t.detailpage_send : target === 'post' && q.get('returnTo') !== 'edit' ? t.media_next : t.media_done}{selected.length ? ` (${selected.length})` : ''}</button>
    </footer>
  </div>;
}
