import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { BackDispatcher } from '@/os/BackDispatcher';
import { ClipboardService } from '@/os/ClipboardService';
import { useLocale } from '../locale';
import { useBilibiliStore, type BilibiliPost } from '../state';
import { useAuthors, useVideos } from '../hooks/useData';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';
import { formatBilibiliSearchDate } from '../utils/localize';
import { IcClose, IcForward, IcLike, IcMessage, IcMore, IcPlay } from '../res/icons';
import { ProfileImage } from './ProfileImage';
import './DynamicCard.css';

export function DynamicCard({ post, detail = false }: { post: BilibiliPost; detail?: boolean }) {
  const locale = useLocale(), en = locale === 'en', user = useBilibiliStore(s => s.user);
  const { bindTap } = useBilibiliGestures(), authors = useAuthors(), videos = useVideos();
  const mine = post.authorId === String(user.uid), author = authors[Number(post.authorId)];
  const name = mine ? user.name : author?.name || post.authorId;
  const avatar = mine ? user.avatar : author?.face;
  const video = videos.find(v => v.id === post.videoId);
  const [preview, setPreview] = useState<number | null>(null), [menu, setMenu] = useState(false), [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const overlayRoot = cardRef.current?.closest('.bilibili-app');
  useEffect(() => {
    if (preview === null && !menu) return;
    return BackDispatcher.register(`bili.dynamic.overlay.${post.id}`, () => {
      if (window.__OS__?.state.activeAppId !== 'bilibili') return false;
      setPreview(null); setMenu(false); return true;
    }, 220);
  }, [preview, menu, post.id]);
  const open = bindTap('social.post.open', { params: { postId: post.id } });
  return <article ref={cardRef} className="bili-dynamic-card" data-post-id={post.id}>
    <header className="bili-dynamic-author">
      <button className="bili-dynamic-identity" {...(mine ? bindTap('space.open') : bindTap('user.open', { params: { mid: post.authorId } }))}>
        <span className="bili-dynamic-avatar">{avatar ? <ProfileImage path={avatar} alt=""/> : name.slice(0, 1)}</span>
        <span><strong>{name}</strong><small>{formatBilibiliSearchDate(post.createdAt, locale)} · {en ? 'Public' : '公开'}</small></span>
      </button>
      {mine && <button aria-label={en ? 'More post options' : '动态更多操作'} onClick={() => setMenu(true)}><IcMore size={22}/></button>}
    </header>
    <div className="bili-dynamic-body" {...(!detail ? open : {})}>{post.title && <h3>{post.title}</h3>}<p>{post.body}</p></div>
    {!!post.images?.length && <div className={`bili-dynamic-images count-${post.images.length}`}>{post.images.map((path, index) => <button key={path} aria-label={en ? `View photo ${index + 1}` : `查看图片 ${index + 1}`} onClick={() => setPreview(index)}><AsyncFsImage path={path} alt={en ? `Photo ${index + 1}` : `图片 ${index + 1}`}/></button>)}</div>}
    {post.videoId && <button className="bili-dynamic-video" {...bindTap('social.original.open', { params: { bvid: post.videoId } })}>
      {video?.cover && <img src={video.cover} alt="" referrerPolicy="no-referrer"/>}<span><small>{en ? 'Shared video' : '转发视频'}</small><strong>{video?.title || post.videoId}</strong></span><IcPlay size={18}/>
    </button>}
    <footer className="bili-dynamic-actions">
      <button onClick={() => { ClipboardService.copyText([post.title, post.body].filter(Boolean).join('\n'), 'bilibili'); setCopied(true); }} aria-label={en ? 'Copy post text' : '复制动态文字'}><IcForward size={19}/>{copied ? (en ? 'Copied' : '已复制') : (en ? 'Copy' : '复制')}</button>
      <button {...(!detail ? open : { onClick: () => document.querySelector<HTMLTextAreaElement>('.bili-dynamic-comment-input textarea')?.focus() })} aria-label={en ? 'Comments' : '评论'}><IcMessage size={19}/>{post.comments?.length || (en ? 'Comment' : '评论')}</button>
      <button aria-label={en ? 'Like' : '点赞'} aria-pressed={!!post.likedByMe} {...bindTap({ kind: 'action', id: 'social.post.like' }, { params: { postId: post.id }, onTrigger: () => useBilibiliStore.getState().togglePostLike(post.id) })}><IcLike size={19}/>{post.likedByMe ? '1' : (en ? 'Like' : '点赞')}</button>
    </footer>
    {menu && overlayRoot && createPortal(<div className="bili-dynamic-modal" role="dialog" aria-modal="true" aria-label={en ? 'Delete post?' : '删除动态？'}><div className="bili-dynamic-sheet"><strong>{en ? 'Delete this post?' : '确定删除这条动态？'}</strong><button className="danger" {...bindTap({ kind: 'action', id: 'social.post.delete' }, { params: { postId: post.id }, onTrigger: () => useBilibiliStore.getState().deletePost(post.id) })}>{en ? 'Delete' : '删除'}</button><button onClick={() => setMenu(false)}>{en ? 'Cancel' : '取消'}</button></div></div>, overlayRoot)}
    {preview !== null && overlayRoot && createPortal(<div className="bili-dynamic-preview" data-status-bar-hidden="true" data-status-bar-foreground="light" data-navigation-bar-foreground="light" role="dialog" aria-modal="true" aria-label={en ? 'Photo preview' : '图片预览'}><header><button aria-label={en ? 'Close' : '关闭'} onClick={() => setPreview(null)}><IcClose size={24}/></button><span>{preview + 1}/{post.images!.length}</span></header><div className="bili-dynamic-preview-media"><AsyncFsImage path={post.images![preview]} alt={en ? 'Post photo' : '动态图片'}/></div><footer><button disabled={preview === 0} onClick={() => setPreview(preview - 1)}>{en ? 'Previous' : '上一张'}</button><button disabled={preview === post.images!.length - 1} onClick={() => setPreview(preview + 1)}>{en ? 'Next' : '下一张'}</button></footer></div>, overlayRoot)}
  </article>;
}
