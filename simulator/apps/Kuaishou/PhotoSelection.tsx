import { useEffect, useState } from 'react';
import { BackDispatcher } from '@/os/BackDispatcher';
import { useMediaItems } from '@/os/hooks/useMediaItems';
import { isSendableImage } from '@/ui/media/images';
import { Photo } from './media';
import { dismissKeyboard } from './components';
import { useKuaishouStore, EMPTY_DRAFT } from './state';
import { useKuaishouStrings } from './hooks/useKuaishouStrings';
import { useKuaishouGestures } from './hooks/useKuaishouGestures';
import { IcClose } from './res/icons';

/** Shared by comment and message composers; selection stays in the owning draft. */
export function PhotoSelection({ draftKey, action }: { draftKey: string; action: string }) {
  const items = useMediaItems('image', true).filter(item => isSendableImage(item.path));
  const selected = useKuaishouStore(s => s.drafts[draftKey]?.images || EMPTY_DRAFT.images);
  const { bindAction } = useKuaishouGestures(), t = useKuaishouStrings();
  return <>
    <p className="ks-selection-hint">{selected.length ? `${t.selected} ${selected.length}/9` : t.photoLimit}</p>
    <div className="ks-gallery" data-scroll-container="gallery" data-scroll-direction="vertical">
      {items.map(item => <button key={item.path} aria-label={item.name} aria-pressed={selected.includes(item.path)}
        disabled={selected.length >= 9 && !selected.includes(item.path)}
        {...bindAction(action, { params: { path: item.path }, onTrigger: () => useKuaishouStore.getState().selectImage(draftKey, item.path) })}>
        <Photo path={item.path} alt={item.name}/><span>{selected.includes(item.path) ? selected.indexOf(item.path) + 1 : ''}</span>
      </button>)}
    </div>
    {!items.length && <p className="ks-empty">{t.noPhotos}</p>}
  </>;
}

export function PhotoAttachments({ draftKey }: { draftKey: string }) {
  const selected = useKuaishouStore(s => s.drafts[draftKey]?.images || EMPTY_DRAFT.images), t = useKuaishouStrings();
  const { bindAction } = useKuaishouGestures();
  const [preview, setPreview] = useState('');
  useEffect(() => {
    if (!preview) return;
    return BackDispatcher.register(`kuaishou.attachment.${draftKey}`, () => {
      if (window.__OS__?.state.activeAppId !== 'kuaishou') return false;
      setPreview(''); return true;
    }, 200);
  }, [preview, draftKey]);
  if (!selected.length) return null;
  return <>
    <div className="ks-attachments" data-scroll-container="attachments" data-scroll-direction="horizontal">
      {selected.map((path, index) => <div className="ks-attachment" key={path}>
        <button aria-label={`${t.preview} ${index + 1}`} {...bindAction('kuaishou.attachment.preview', { params: { path }, beforeTrigger: dismissKeyboard, onTrigger: () => setPreview(path) })}><Photo path={path}/></button>
        <button className="ks-attachment-remove" aria-label={`${t.removePhoto} ${index + 1}`} {...bindAction('kuaishou.attachment.remove', { params: { path }, onTrigger: () => useKuaishouStore.getState().selectImage(draftKey, path) })}><IcClose size={14}/></button>
      </div>)}
    </div>
    {preview && <div className="ks-image-viewer" role="dialog" aria-modal="true" aria-label={t.previewSelected}>
      <button className="ks-image-close" aria-label={t.close} {...bindAction('kuaishou.attachment.preview.close', { onTrigger: () => setPreview('') })}><IcClose/></button>
      <Photo path={preview}/>
    </div>}
  </>;
}
