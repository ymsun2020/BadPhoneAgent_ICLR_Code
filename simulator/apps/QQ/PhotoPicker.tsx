import { useState, type ButtonHTMLAttributes } from 'react';
import { useMediaItems } from '@/os/hooks/useMediaItems';
import { isSendableImage } from '@/ui/media/images';
import { Photo } from './media';
import { useQQStrings } from './hooks/useQQStrings';
import { IcBack, IcClose } from './res/icons';

type Binding = ButtonHTMLAttributes<HTMLButtonElement>;

/** Selection stays local until confirmation, so cancel never changes a draft. */
export function QQPhotoPicker({ initial, cancel, select, confirm, send = false }: {
  initial: string[];
  cancel: Binding;
  select: (path: string, toggle: () => void) => Binding;
  confirm: (images: string[], fail: () => void) => Binding;
  send?: boolean;
}) {
  const t = useQQStrings();
  const items = useMediaItems('image', true).filter(item => isSendableImage(item.path));
  const [selected, setSelected] = useState(initial);
  const [preview, setPreview] = useState(false);
  const [index, setIndex] = useState(0);
  const [error, setError] = useState<'imageLimit' | 'imageUnavailable' | ''>('');
  const toggle = (path: string) => {
    setError('');
    if (!selected.includes(path) && selected.length >= 9) {
      setError('imageLimit');
      return;
    }
    setSelected(previous => previous.includes(path) ? previous.filter(p => p !== path) : [...previous, path]);
  };
  return <section className="qq-photo-picker pt-10" data-status-bar-foreground={preview ? 'light' : 'dark'} data-navigation-bar-foreground={preview ? 'light' : 'dark'}>
    <header className="qq-header"><button aria-label={t.cancel} {...cancel}><IcBack/></button><strong>{t.recent}</strong><span>{selected.length}/9</span></header>
    <main data-scroll-container="attachments" data-scroll-direction="vertical">
      <div className="qq-gallery post">{items.map(item => <button key={item.path} aria-label={item.name} aria-pressed={selected.includes(item.path)} {...select(item.path, () => toggle(item.path))}>
        <Photo path={item.path} alt={item.name}/><span>{selected.includes(item.path) ? selected.indexOf(item.path) + 1 : ''}</span>
      </button>)}</div>
      {!items.length && <p className="qq-empty">{t.noPhotos}</p>}
    </main>
    {error && <p role="alert" className="qq-photo-error">{t[error]}</p>}
    <footer><button disabled={!selected.length} onClick={() => { setIndex(0); setPreview(true); }}>{t.preview}</button><small>{t.imageOriginal}</small><button className="qq-primary" disabled={send && !selected.length} {...confirm(selected, () => setError('imageUnavailable'))}>{send ? t.send : t.done} ({selected.length})</button></footer>
    {preview && selected.length > 0 && <div role="dialog" aria-modal="true" aria-label={t.preview} className="qq-photo-preview" data-status-bar-foreground="light" data-navigation-bar-foreground="light">
      <header><button aria-label={t.close} onClick={() => setPreview(false)}><IcClose/></button><span>{index + 1}/{selected.length}</span></header>
      <div className="qq-photo-preview-stage"><Photo path={selected[index]} alt={t.preview}/></div>
      <footer><button disabled={index === 0} aria-label={t.back} onClick={() => setIndex(i => i - 1)}>‹</button><div>{selected.map((path, i) => <button key={path} aria-label={`${t.photo} ${i + 1}`} aria-pressed={i === index} onClick={() => setIndex(i)}><Photo path={path}/></button>)}</div><button disabled={index === selected.length - 1} aria-label={t.next} onClick={() => setIndex(i => i + 1)}>›</button></footer>
    </div>}
  </section>;
}
