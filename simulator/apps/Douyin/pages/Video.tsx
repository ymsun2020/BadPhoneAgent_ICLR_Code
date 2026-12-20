import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { BASE_COMMENTS, videoIdsForSource } from '../data';
import { useDouyinStore, commentDraftKey } from '../state';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { Avatar, count, dismissKeyboard, FeedHeader, Header, IMAGES, MessageBody, Page, ScrollMemory, ToastContext, useUsers, useVideos, VIDEOS } from '../components';
import { IcAt, IcClose, IcComment, IcImage, IcLike, IcMusic, IcPlay, IcPlus, IcSave, IcShare, IcSmile } from '../res/icons';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { PhotoWork, WorkClip } from '../media';
import type { DouyinComment, DouyinVideo } from '../types';

function VideoFrame({ video, active, origin, routeVideoId }: { video: DouyinVideo; active: boolean; origin: string; routeVideoId: string }) {
  const t = useDouyinStrings(), users = useUsers(), { bindTap, bindAction } = useDouyinGestures();
  const likes = useDouyinStore(s => s.user.likedVideoIds), saves = useDouyinStore(s => s.user.savedVideoIds), comments = useDouyinStore(s => s.comments);
  const [paused, setPaused] = useState(false);
  const following = useDouyinStore(s => s.user.followingUserIds), selfId = useDouyinStore(s => s.user.id);
  const liked = likes.includes(video.id), saved = saves.includes(video.id);
  return <article className="dy-video-frame" data-video-id={video.id} data-active={active ? 'true' : 'false'}>
    {video.kind === 'image' ? <PhotoWork images={video.images || [video.media]}/> : <><WorkClip video={video} lazy load={active} active={active && !paused} className="dy-video-media"/>
    <button className="dy-play-surface" aria-label={paused ? t.play : t.pause} {...bindAction('douyin.video.play.toggle', { onTrigger: () => setPaused(!paused) })}>{paused && <IcPlay size={64} fill="currentColor"/>}</button></>}
    <aside className="dy-video-actions">
      <div className="dy-author"><button aria-label={users[video.authorId].nickname} {...bindTap('douyin.profile.open', { params: { userId: video.authorId } })}><Avatar user={users[video.authorId]}/></button>{video.authorId !== selfId && !following.includes(video.authorId) && <button className="dy-author-follow" aria-label={t.follow} {...bindAction('douyin.user.follow.toggle', { params: { userId: video.authorId }, onTrigger: () => useDouyinStore.getState().toggleFollow(video.authorId) })}><IcPlus size={14}/></button>}</div>
      <button aria-label={liked ? t.liked : t.like} aria-pressed={liked} className={liked ? 'dy-liked' : ''} {...bindAction('douyin.video.like.toggle', { params: { videoId: video.id }, onTrigger: () => useDouyinStore.getState().toggleLike(video.id) })}><IcLike size={34} fill="currentColor" strokeWidth={1}/><small>{count(video.likeCount + Number(liked))}</small></button>
      <button aria-label={t.comment} {...bindTap('douyin.comment.open', { params: { videoId: routeVideoId || video.id, targetVideoId: video.id, origin } })}><IcComment size={33} fill="white" color="white"/><small>{video.commentCount + Object.values(comments).filter(c => c.videoId === video.id).length}</small></button>
      <button aria-label={saved ? t.saved : t.save} aria-pressed={saved} className={saved ? 'dy-saved' : ''} {...bindAction('douyin.video.save.toggle', { params: { videoId: video.id }, onTrigger: () => useDouyinStore.getState().toggleSave(video.id) })}><IcSave size={33} fill="currentColor"/><small>{count((video.createdAt ? 0 : 124) + Number(saved))}</small></button>
      <span className="dy-action-decoration"><IcShare size={31} fill="currentColor"/><small>{video.createdAt ? 0 : 268}</small></span><span className="dy-record"><IcMusic size={20}/></span>
    </aside>
    <div className="dy-video-caption"><button {...bindTap('douyin.profile.open', { params: { userId: video.authorId } })}>@{users[video.authorId].nickname}</button><p>{video.caption}</p></div>
  </article>;
}

function CommentPhoto({ comment }: { comment: DouyinComment }) {
  const t = useDouyinStrings(), { bindTap } = useDouyinGestures();
  return comment.imagePath ? <button className="dy-comment-photo" aria-label={t.image}
    {...bindTap('douyin.comment.image.open', { params: { videoId: comment.videoId, commentId: comment.id }, beforeTrigger: dismissKeyboard })}>
    <AsyncFsImage path={comment.imagePath} alt={t.image}/>
  </button> : null;
}

function Comments({ videoId, origin, routeVideoId }: { videoId: string; origin: string; routeVideoId: string }) {
  const [query] = useSearchParams(), replying = query.get('panel') === 'reply', parentId = query.get('parentCommentId') || null;
  const overlay = useDouyinStore(s => s.comments), users = useUsers(), comments = { ...BASE_COMMENTS, ...overlay };
  const rootComments = Object.values(comments).filter(c => c.videoId === videoId && !c.parentCommentId);
  const key = commentDraftKey(videoId, parentId), body = useDouyinStore(s => s.drafts[key] || '');
  const imagePath = useDouyinStore(s => s.commentImages?.[key] || '');
  const t = useDouyinStrings(), { bindBack, bindTap, bindAction, back } = useDouyinGestures(), notify = useContext(ToastContext);
  const field = useRef<HTMLTextAreaElement>(null), list = useRef<HTMLDivElement>(null);
  useEffect(() => { if (replying) field.current?.focus(); }, [replying, parentId]);
  useEffect(() => { const last = Object.values(overlay).filter(c => c.videoId === videoId).at(-1); if (last) list.current?.querySelector(`[data-comment-id="${last.id}"]`)?.scrollIntoView({ block: 'nearest' }); }, [overlay, videoId]);
  return <div className="dy-comments-layer">
    <button className="dy-comment-backdrop" aria-label={t.close} {...bindBack()}/>
    <section className="dy-comments-sheet" role="dialog" aria-modal="true" aria-label={t.comment} data-keep-keyboard="true">
      <header><span>{rootComments.length} {t.commentsCount}</span><button className="dy-icon" aria-label={t.close} {...bindBack()}><IcClose size={22}/></button></header>
      <div ref={list} className="dy-comment-list" data-scroll-container="comments" data-scroll-direction="vertical">
        <p className="dy-everyone-searches">{t.everyoneSearches}：{t.defaultTopic}</p>
        {rootComments.map(comment => <div key={comment.id} data-comment-id={comment.id} className="dy-comment"><Avatar user={users[comment.authorId] || users.me}/><div><small>{users[comment.authorId]?.nickname}</small><p><MessageBody body={comment.body}/></p><CommentPhoto comment={comment}/><div className="dy-comment-meta">{t.date} · {t.location} <button {...bindTap('douyin.reply.open', { params: { videoId: routeVideoId || videoId, targetVideoId: videoId, parentCommentId: comment.id, origin } })}>{t.reply}</button></div>{Object.values(comments).filter(c => c.parentCommentId === comment.id && c.videoId === videoId).map(reply => <div className="dy-reply" data-comment-id={reply.id} key={reply.id}><small>{users[reply.authorId]?.nickname} · {t.justNow}</small><p><MessageBody body={reply.body}/></p><CommentPhoto comment={reply}/></div>)}</div><IcLike size={14}/></div>)}
      </div>
      {replying || imagePath ? <div className="dy-reply-input" data-keep-keyboard="true"><div className="dy-compose-row"><textarea ref={field} rows={2} aria-label={parentId ? `${t.replyTo} @${users[comments[parentId]?.authorId]?.nickname || ''}` : t.commentHint} placeholder={parentId ? `${t.replyTo} @${users[comments[parentId]?.authorId]?.nickname || ''}` : t.commentHint} value={body} data-action="douyin.comment.body.input" data-action-type="input" data-action-params={JSON.stringify({ value: body })} onChange={e => useDouyinStore.getState().updateDraft(key, e.target.value)}/><button className="dy-send" disabled={!body.trim() && !imagePath} onPointerDown={e => e.preventDefault()} {...bindAction('douyin.comment.send.submit', { onTrigger: () => { if (useDouyinStore.getState().comment(videoId, parentId)) { dismissKeyboard(); if (replying) back(); notify('published'); } else notify('photoUnavailable'); } })}>{t.publish}</button></div>{imagePath && <div className="dy-comment-attachment"><AsyncFsImage path={imagePath} alt={t.image}/><button className="dy-icon" aria-label={t.removeCommentPhoto} {...bindAction('douyin.comment.image.remove', { onTrigger: () => { useDouyinStore.getState().setCommentImage(videoId, parentId, null); } })}><IcClose size={18}/></button></div>}<div className="dy-input-tools"><button className="dy-icon" aria-label={t.commentPhoto} {...bindTap('douyin.comment.media.open', { params: { videoId, ...(parentId ? { parentCommentId: parentId } : {}) }, beforeTrigger: dismissKeyboard })}><IcImage/></button><IcAt aria-hidden="true"/><IcSmile aria-hidden="true"/></div></div>
        : <div className="dy-comment-prompt"><button className="dy-comment-prompt-input" {...bindTap('douyin.reply.open', { params: { videoId: routeVideoId || videoId, targetVideoId: videoId, origin } })}>{t.commentHint}</button><button className="dy-icon" aria-label={t.commentPhoto} {...bindTap('douyin.comment.media.open', { params: { videoId }, beforeTrigger: dismissKeyboard })}><IcImage size={23}/></button><IcAt size={23}/><IcSmile size={23}/></div>}
    </section>
  </div>;
}

function VideoDeck({ origin = 'video', source = 'single' }: { origin?: string; source?: string }) {
  const home = origin !== 'video', { videoId = '' } = useParams(), [query] = useSearchParams(), q = query.get('q') || '';
  const videos = useVideos();
  const [ids] = useState(() => { const s = useDouyinStore.getState(); return videoIdsForSource(source, s.user, q, query.get('authorId') || '', videoId, s.videos); });
  const memory = useContext(ScrollMemory), key = `deck:${origin}:${source}:${q}:${query.get('authorId') || ''}:${videoId}`;
  const initial = Math.min(Math.max(0, ids.length - 1), memory.get(key) ?? Math.max(0, ids.indexOf(videoId)));
  const [index, setIndex] = useState(initial), deck = useRef<HTMLDivElement>(null), drag = useRef<{ x: number; y: number; index: number } | null>(null), suppressClick = useRef(false);
  const t = useDouyinStrings(), { bindTap } = useDouyinGestures();
  const panel = query.get('panel'), target = query.get('targetVideoId') || ids[index];
  useLayoutEffect(() => {
    const node = deck.current; if (!node) return;
    node.scrollTop = initial * node.clientHeight;
    const observer = new ResizeObserver(() => { node.scrollTop = (memory.get(key) ?? initial) * node.clientHeight; });
    observer.observe(node); return () => observer.disconnect();
  }, [key, initial, memory]);
  if (!home && !videos[videoId]) return <Page><Header title={t.videos}/><p className="dy-empty">{t.notAvailable}</p></Page>;
  return <Page dark tabs={home} className="dy-video-page">
    {origin === 'friends' ? <Header title={t.friends} noBack/> : home ? <FeedHeader/> : <Header><span className="dy-detail-search">{q || t.videos}</span></Header>}
    <div ref={deck} className="dy-video-deck" data-scroll-container="main" data-scroll-direction="vertical"
      onScroll={e => { const next = Math.max(0, Math.min(ids.length - 1, Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight))); setIndex(next); memory.set(key, next); if (source === 'search') memory.set(`searchIndex:${q}`, next); }}
      onPointerDown={e => { suppressClick.current = false; if (e.pointerType === 'mouse' && !(e.target as Element).closest('button:not(.dy-play-surface),input,textarea')) drag.current = { x: e.clientX, y: e.clientY, index }; }}
      onPointerMove={e => { if (drag.current && Math.abs(drag.current.y - e.clientY) > 12 && Math.abs(drag.current.y - e.clientY) > Math.abs(drag.current.x - e.clientX)) { suppressClick.current = true; e.currentTarget.setPointerCapture(e.pointerId); } }}
      onPointerUp={e => { const d = drag.current; drag.current = null; if (d && Math.abs(d.y - e.clientY) > 35 && Math.abs(d.y - e.clientY) > Math.abs(d.x - e.clientX)) { suppressClick.current = true; const next = Math.max(0, Math.min(ids.length - 1, d.index + (d.y > e.clientY ? 1 : -1))); e.currentTarget.scrollTo({ top: next * e.currentTarget.clientHeight, behavior: 'smooth' }); } }}
      onClickCapture={e => { if (suppressClick.current) { e.preventDefault(); e.stopPropagation(); suppressClick.current = false; } }}
      onPointerCancel={() => { drag.current = null; }}>
      {ids.length ? ids.map((id, i) => <VideoFrame key={id} video={videos[id]} active={i === index && !panel} origin={source === 'following' ? 'following' : origin} routeVideoId={videoId}/>) : <p className="dy-empty">{t.noContent}</p>}
    </div>
    {!home && ids.length > 0 && <button className="dy-detail-comment" {...bindTap('douyin.comment.open', { params: { videoId, targetVideoId: ids[index], origin } })}><span>{t.commentHint}</span><IcAt/><IcSmile/></button>}
    {panel && target && videos[target] && <Comments videoId={target} origin={source === 'following' ? 'following' : origin} routeVideoId={videoId}/>}
  </Page>;
}
export function HomePage() { const [q] = useSearchParams(), source = q.get('feed') === 'following' ? 'following' : 'home'; return <VideoDeck key={source} origin="home" source={source}/>; }
export function FriendsPage() { return <VideoDeck origin="friends" source="friends"/>; }
export function VideoPage() { const [q] = useSearchParams(), {videoId} = useParams(), source = q.get('source') || (q.get('q') ? 'search' : 'single'); return <VideoDeck key={`${source}:${q.get('q')}:${q.get('authorId')}:${videoId}`} source={source}/>; }
