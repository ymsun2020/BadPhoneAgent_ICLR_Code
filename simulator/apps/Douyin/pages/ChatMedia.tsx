import { useContext, useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import * as MediaService from '@/os/MediaService';
import { initFileSystem } from '@/os/FileSystemService';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { MAX_CHAT_IMAGES, CHAT_IMAGE_MIME_TYPES } from '../constants';
import { Header, Page, Scroll, ToastContext } from '../components';
import { useDouyinStore } from '../state';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { IcBack, IcClose } from '../res/icons';

const gallery = () => MediaService.getMediaItems({ type: 'image' })
  .filter(item => CHAT_IMAGE_MIME_TYPES.includes(item.mimeType)).sort((a, b) => b.createdAt - a.createdAt);

export function ChatMediaPage() {
  const { userId = '' } = useParams();
  // Changing recipient must discard the previous recipient's selection.
  return <PhotoPicker key={userId} userId={userId}/>;
}

function PhotoPicker({ userId }: { userId: string }) {
  const [query] = useSearchParams(), preview = query.get('panel') === 'preview';
  const t = useDouyinStrings(), notify = useContext(ToastContext);
  const { bindTap, bindAction, bindBack, go } = useDouyinGestures();
  const user = useDouyinStore(s => s.user);
  const allowed = user.followingUserIds.includes(userId) && !!user.followedByUserIds?.includes(userId);
  const [items, setItems] = useState(gallery), [selected, setSelected] = useState<string[]>([]);
  const [original, setOriginal] = useState(false), [sending, setSending] = useState(false);
  const pending = useRef(false), mounted = useRef(true);
  const activePath = query.get('path') || selected[0] || '';
  useEffect(() => {
    mounted.current = true;
    void initFileSystem().then(() => { if (mounted.current) setItems(gallery()); });
    return () => { mounted.current = false; };
  }, []);
  const select = (path: string) => {
    if (pending.current) return;
    if (selected.includes(path)) setSelected(selected.filter(p => p !== path));
    else if (selected.length < MAX_CHAT_IMAGES) setSelected([...selected, path]);
    else notify('photoLimit');
  };
  const previewPhoto = preview && items.some(item => item.path === activePath) ? activePath : '';
  const sendPaths = selected.length ? selected : previewPhoto ? [previewPhoto] : [];
  const send = async () => {
    if (pending.current || !sendPaths.length) return;
    pending.current = true; setSending(true);
    const ids = await useDouyinStore.getState().sendImages(userId, sendPaths, original);
    if (!mounted.current) return;
    if (ids) {
      // Remove tools, gallery and preview entries from the back stack.
      go('douyin.media.finish', { userId }, { popTo: `/messages/${userId}`, popToInclusive: true });
      notify('sent');
    } else { pending.current = false; setSending(false); notify('photoUnavailable'); }
  };
  if (!allowed) return <Page><Header title={t.album}/><p className="dy-empty">{t.mutualPhotoOnly}</p></Page>;
  return <Page dark={preview} className={`dy-media-page ${preview ? 'dy-media-preview' : ''}`}>
    <header className="dy-media-header">
      <button aria-label={preview ? t.back : t.cancel} {...bindBack()}>{preview ? <IcBack/> : <IcClose/>}</button>
      {!preview && <strong>{t.allPhotos}</strong>}
      {preview ? <button className="dy-preview-select" aria-label={t.selectPhoto} aria-pressed={selected.includes(activePath)} disabled={sending}
        {...bindAction('douyin.media.preview.photo.select.item', { params: { path: activePath }, onTrigger: () => select(activePath) })}>
        <i className={selected.includes(activePath) ? 'selected' : ''}>{selected.includes(activePath) ? selected.indexOf(activePath) + 1 : ''}</i>{t.selectPhoto}</button> : <span/>}
    </header>
    {preview ? <div className="dy-media-large"><AsyncFsImage key={activePath} path={activePath} alt={t.image}/></div> : <>
      <div className="dy-media-tabs"><b>{t.photos}</b></div>
      <Scroll className="dy-media-scroll"><div className="dy-media-grid">{items.map(item => <div className="dy-media-tile" key={item.path}>
        <button aria-label={item.name} {...bindTap('douyin.media.preview.open', { params: { path: item.path } })}><AsyncFsImage path={item.path} alt={item.name}/></button>
        <button className="dy-photo-check" aria-label={`${t.selectPhoto} ${item.name}`} aria-pressed={selected.includes(item.path)} disabled={sending}
          {...bindAction('douyin.media.photo.select.item', { params: { path: item.path }, onTrigger: () => select(item.path) })}>
          <i className={selected.includes(item.path) ? 'selected' : ''}>{selected.includes(item.path) ? selected.indexOf(item.path) + 1 : ''}</i></button>
      </div>)}</div>{!items.length && <p className="dy-empty">{t.noContent}</p>}</Scroll>
    </>}
    {preview && <div className="dy-media-selection" data-scroll-container="selection" data-scroll-direction="horizontal">
      {selected.map(path => <button key={path} className={path === activePath ? 'active' : ''} aria-label={MediaService.getMediaItem(path)?.name || t.image}
        {...bindTap('douyin.media.preview.switch', { params: { path } })}><AsyncFsImage path={path} alt={t.image}/></button>)}
    </div>}
    <footer className="dy-media-footer">
      <button aria-pressed={original} disabled={sending} {...(preview ? bindAction('douyin.media.preview.original.toggle', { onTrigger: () => setOriginal(!original) }) : bindAction('douyin.media.original.toggle', { onTrigger: () => setOriginal(!original) }))}><i className={original ? 'selected' : ''}>{original ? '✓' : ''}</i>{t.originalPhoto}</button>
      <button className="dy-send" disabled={!sendPaths.length || sending} {...(preview ? bindAction('douyin.media.preview.send.submit', { onTrigger: () => { void send(); } }) : bindAction('douyin.media.send.submit', { onTrigger: () => { void send(); } }))}>{sending ? t.photoSending : previewPhoto && !selected.length ? t.sendThisPhoto : t.send}{selected.length ? `(${selected.length})` : ''}</button>
    </footer>
  </Page>;
}

export function MessageImagePage() {
  const { userId, messageId = '' } = useParams(), t = useDouyinStrings();
  const message = useDouyinStore(s => s.messages[messageId]);
  const path = message?.chatId === userId && message.type === 'image' ? message.imagePath : undefined;
  return <Page dark className="dy-media-preview"><Header title={t.image}/>{path
    ? <div className="dy-media-large"><AsyncFsImage path={path} alt={t.image}/></div>
    : <p className="dy-empty">{t.photoUnavailable}</p>}</Page>;
}
