import { useContext, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import * as MediaService from '@/os/MediaService';
import { initFileSystem } from '@/os/FileSystemService';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { CHAT_IMAGE_MIME_TYPES } from '../constants';
import { Header, Page, Scroll, ToastContext } from '../components';
import { BASE_COMMENTS } from '../data';
import { useDouyinStore, commentDraftKey } from '../state';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { useDouyinGestures } from '../hooks/useDouyinGestures';

const gallery = () => MediaService.getMediaItems({ type: 'image' })
  .filter(item => item.size > 0 && CHAT_IMAGE_MIME_TYPES.includes(item.mimeType))
  .sort((a, b) => b.createdAt - a.createdAt);

export function CommentMediaPage() {
  const { videoId = '' } = useParams(), [query] = useSearchParams();
  const parentId = query.get('parentCommentId') || null;
  return <CommentPhotoPicker key={commentDraftKey(videoId, parentId)} videoId={videoId} parentId={parentId}/>;
}

function CommentPhotoPicker({ videoId, parentId }: { videoId: string; parentId: string | null }) {
  const t = useDouyinStrings(), notify = useContext(ToastContext), { bindAction, back } = useDouyinGestures();
  const [items, setItems] = useState(gallery);
  const [selected, setSelected] = useState(() => useDouyinStore.getState().commentImages?.[commentDraftKey(videoId, parentId)] || '');
  useEffect(() => {
    let active = true;
    void initFileSystem().then(() => { if (active) setItems(gallery()); });
    return () => { active = false; };
  }, []);
  return <Page className="dy-media-page">
    <Header title={t.allPhotos}/><div className="dy-media-tabs"><b>{t.photos}</b></div>
    <Scroll className="dy-media-scroll"><div className="dy-media-grid">{items.map(item => <div className="dy-media-tile" key={item.path}>
      <button aria-label={item.name} aria-pressed={selected === item.path}
        {...bindAction('douyin.commentMedia.photo.select.item', { params: { path: item.path }, onTrigger: () => setSelected(selected === item.path ? '' : item.path) })}>
        <AsyncFsImage path={item.path} alt={item.name}/><span className="dy-photo-check"><i className={selected === item.path ? 'selected' : ''}>{selected === item.path ? '1' : ''}</i></span>
      </button>
    </div>)}</div>{!items.length && <p className="dy-empty">{t.noContent}</p>}</Scroll>
    <footer className="dy-media-footer"><span>{t.chooseOnePhoto}</span><button className="dy-send" disabled={!selected}
      {...bindAction('douyin.commentMedia.confirm.submit', { onTrigger: () => {
        if (useDouyinStore.getState().setCommentImage(videoId, parentId, selected)) back();
        else notify('photoUnavailable');
      } })}>{t.usePhoto}{selected ? '(1)' : ''}</button></footer>
  </Page>;
}

export function CommentImagePage() {
  const { videoId, commentId = '' } = useParams(), t = useDouyinStrings();
  const comment = useDouyinStore(s => s.comments[commentId]) || BASE_COMMENTS[commentId];
  return <Page dark className="dy-media-preview"><Header title={t.image}/>{comment?.videoId === videoId && comment.imagePath
    ? <div className="dy-media-large"><AsyncFsImage path={comment.imagePath} alt={t.image}/></div>
    : <p className="dy-empty">{t.photoUnavailable}</p>}</Page>;
}
