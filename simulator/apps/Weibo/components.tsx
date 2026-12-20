import { useLocale } from '@/os/locale';
import { createContext, useContext, useLayoutEffect, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import * as TimeService from '@/os/TimeService';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { BASE_POSTS, BASE_USERS } from './data';
import { CONTENT_IMAGES, CONTENT_VIDEOS } from './data/contentMedia';
import { useWeiboStore } from './state';
import { useWeiboGestures } from './hooks/useWeiboGestures';
import { useWeiboStrings } from './hooks/useWeiboStrings';
import type { WeiboPost, WeiboUser } from './types';
import { IcBack, IcHome, IcVideo, IcExplore, IcMail, IcUser, IcMore, IcComment, IcLike, IcRepost, IcPlay, IcLauncher, IcCheck } from './res/icons';
import street from './assets/street.jpg';
import tram from './assets/tram.jpg';
import cafe from './assets/cafe.png';
import cat from './assets/cat.png';
import basketball from './assets/basketball.png';
import desk from './assets/desk.png';
import noodles from './assets/noodles.jpg';
import dinner from './assets/dinner.jpg';
import streetVideo from './assets/street.mp4';
import tramVideo from './assets/tram.mp4';
import cafeVideo from './assets/cafe.mp4';
import catVideo from './assets/cat.mp4';
import basketballVideo from './assets/basketball.mp4';
import deskVideo from './assets/desk.mp4';
import noodlesVideo from './assets/noodles.mp4';
import dinnerVideo from './assets/dinner.mp4';
import rescueVideo from './assets/task-fixtures/t0-reviewed/n022-rescue.mp4';
import rescuePoster from './assets/task-fixtures/t0-reviewed/n022-rescue-poster.jpg';

export const ASSETS: Record<string, string> = { ...CONTENT_IMAGES, street, tram, cafe, cat, basketball, desk, noodles, dinner, city: street, park: tram, coffee: cafe, 't0-n022-rescue': rescuePoster };
export const VIDEOS: Record<string, string> = { ...CONTENT_VIDEOS, street: streetVideo, tram: tramVideo, cafe: cafeVideo, cat: catVideo, basketball: basketballVideo, desk: deskVideo, noodles: noodlesVideo, dinner: dinnerVideo, daily: streetVideo, 't0-n022-rescue': rescueVideo };
export const ScrollMemory = createContext(new Map<string, number>());
export const ToastContext = createContext<(text: string) => void>(() => {});
export function dismissKeyboard() { (document.activeElement as HTMLElement | null)?.blur(); KeyboardService.hide(); }
export function useContent() {
  const posts = useWeiboStore(s => s.posts), user = useWeiboStore(s => s.user);
  const people = useWeiboStore(s=>s.people);
  return useMemo(() => ({ posts: { ...BASE_POSTS, ...posts }, users: { ...BASE_USERS, ...people, [user.id]: user } }), [posts, user, people]);
}
export function MediaImage({ path, className = '', alt = '' }: { path: string; className?: string; alt?: string }) {
  return path.startsWith('/sdcard/') ? <AsyncFsImage path={path} className={className} alt={alt} /> : <img loading="lazy" decoding="async" className={className} src={ASSETS[path] || path} alt={alt} />;
}
export function Avatar({ user, large = false }: { user: WeiboUser; large?: boolean }) {
  return <span className={`wb-avatar ${large ? 'large' : ''}`}>{user.avatar === 'secretary' ? <IcLauncher size={large ? 72 : 44} /> : <MediaImage path={user.avatar} alt={user.nickname} />}</span>;
}
export function UserLink({ user }: { user: WeiboUser }) {
  const { bindTap } = useWeiboGestures(); const t = useWeiboStrings();
  return <button className="wb-user-link" {...bindTap('weibo.profile.open', { params: { userId: user.id } })}><Avatar user={user}/><span><strong>{user.nickname}</strong>{user.bio&&<small>{user.bio}</small>}</span></button>;
}
export function Header({ title, right, children, noBack = false }: { title?: string; right?: ReactNode; children?: ReactNode; noBack?: boolean }) {
  const { bindBack } = useWeiboGestures(); const t = useWeiboStrings();
  return <header className="wb-header">{!noBack && <button className="wb-icon" aria-label={t.back} {...bindBack()}><IcBack size={26}/></button>}{children || <strong className="wb-header-title">{title}</strong>}{right || <span className="wb-header-spacer"/>}</header>;
}
export function Scroll({ children, className = '', memoryKey }: { children: ReactNode; className?: string; memoryKey?: string }) {
  const ref = useRef<HTMLDivElement>(null), memory = useContext(ScrollMemory), loc = useLocation();
  const key = memoryKey || loc.pathname + (new URLSearchParams(loc.search).get('tab') || '');
  useLayoutEffect(() => { if (ref.current) ref.current.scrollTop = memory.get(key) || 0; }, [key, memory]);
  return <main ref={ref} className={`wb-scroll ${className}`} data-scroll-container="main" data-scroll-direction="vertical" onScroll={e => memory.set(key, e.currentTarget.scrollTop)}>{children}</main>;
}
export function Tabs() {
  const { pathname } = useLocation(); const { bindTap } = useWeiboGestures(); const t = useWeiboStrings();
  return <nav className="wb-bottom-tabs" data-hide-on-keyboard>
    <button className={pathname === '/' ? 'active' : ''} {...(pathname !== '/' ? bindTap('weibo.tab.home') : {})}><IcHome/><span>{t.home}</span></button>
    <button className={pathname === '/videos' ? 'active' : ''} {...(pathname !== '/videos' ? bindTap('weibo.tab.videos') : {})}><IcVideo/><span>{t.videos}</span></button>
    <button className={pathname === '/explore' ? 'active' : ''} {...(pathname !== '/explore' ? bindTap('weibo.tab.explore') : {})}><IcExplore/><span>{t.explore}</span></button>
    <button className={pathname === '/messages' ? 'active' : ''} {...(pathname !== '/messages' ? bindTap('weibo.tab.messages') : {})}><IcMail/><span>{t.messages}</span></button>
    <button className={pathname === '/me' ? 'active' : ''} {...(pathname !== '/me' ? bindTap('weibo.tab.me') : {})}><IcUser/><span>{t.me}</span></button>
  </nav>;
}
export function Page({ children, tabs = false, className = '' }: { children: ReactNode; tabs?: boolean; className?: string }) {
  return <section className={`wb-page ${className}`}>{children}{tabs && <Tabs/>}</section>;
}
export function Sheet({ children, label }: { children: ReactNode; label: string }) {
  const { bindBack } = useWeiboGestures(); const t = useWeiboStrings();
  return <><button className="wb-backdrop" aria-label={t.cancel} {...bindBack()}/><section className="wb-sheet" role="dialog" aria-modal="true" aria-label={label} data-keep-keyboard="true">{children}</section></>;
}
export function PostActions({ post }: { post: WeiboPost }) {
  const { bindTap, bindAction } = useWeiboGestures(); const t = useWeiboStrings();
  const liked = useWeiboStore(s => s.user.likedPostIds.includes(post.id));
  const comments = useWeiboStore(s => s.comments), posts = useWeiboStore(s => s.posts);
  const commentCount = post.commentCount + Object.values(comments).filter(c => c.postId === post.id).length;
  const repostCount = post.repostCount + Object.values(posts).filter(p => p.repostOf === post.id).length;
  return <div className="wb-post-actions">
    <button aria-label={`${t.repost} ${repostCount}`} {...bindTap('weibo.repost.open', { params: { postId: post.id } })}><IcRepost size={21}/><span>{repostCount || t.repost}</span></button>
    <button aria-label={`${t.comment} ${commentCount}`} {...bindTap('weibo.post.comment.open', { params: { postId: post.id } })}><IcComment size={20}/><span>{commentCount || t.comment}</span></button>
    <button aria-label={`${liked ? t.liked : t.like} ${post.likeCount + Number(liked)}`} aria-pressed={liked} className={liked ? 'wb-orange' : ''} {...bindAction('weibo.post.like.toggle', { params: { postId: post.id }, onTrigger: () => useWeiboStore.getState().toggleLike(post.id) })}><IcLike size={20} fill={liked ? 'currentColor' : 'none'}/><span>{post.likeCount + Number(liked)}</span></button>
  </div>;
}
export function OriginalPost({ post }: { post: WeiboPost }) {
  const { users } = useContent(); const t = useWeiboStrings();
  return <div className="wb-original" aria-label={t.original}>{(post.images[0] || post.poster) && <MediaImage path={post.images[0] || post.poster} alt={t.image}/>}<div><b>@{users[post.authorId]?.nickname}</b><p>{post.body}</p></div></div>;
}
export function PostCard({ post, detail = false }: { post: WeiboPost; detail?: boolean }) {
  const locale = useLocale();
  const { users, posts } = useContent(); const { bindTap } = useWeiboGestures(); const t = useWeiboStrings();
  const user = users[post.authorId]; if (!user) return null;
  const date = post.createdAt >= TimeService.now() - 60000 ? t.justNow : TimeService.fromTimestamp(post.createdAt).toLocaleDateString(locale === 'en' ? 'en-US' : 'zh-CN', { month: '2-digit', day: '2-digit' });
  return <article className="wb-post" data-post-id={post.id}>
    <div className="wb-post-heading"><UserLink user={user}/><button className="wb-icon" aria-label={t.more} {...bindTap('weibo.post.menu.open', { params: { postId: post.id } })}><IcMore size={22}/></button></div>
    <small className="wb-post-date">{date} · {t.source}</small>
    <div className="wb-post-body" {...(!detail ? bindTap('weibo.post.open', { params: { postId: post.id } }) : {})}>{post.body}</div>
    {post.images.length > 0 && <div className={`wb-photo-grid ${post.images.length === 1 ? 'single' : post.images.length > 2 ? 'many' : ''}`}>{post.images.map(path => <MediaImage key={path} path={path} alt={t.image}/>)}</div>}
    {post.video && <button className="wb-video-thumb" aria-label={t.play} {...bindTap('weibo.video.open', { params: { postId: post.id } })}><MediaImage path={post.poster} alt={post.body}/><span><IcPlay fill="currentColor" size={30}/></span><small>00:05</small></button>}
    {post.repostOf && posts[post.repostOf] && <OriginalPost post={posts[post.repostOf]}/>}
    {!detail && <PostActions post={post}/>}
  </article>;
}
export function VideoGrid({ posts }: { posts: WeiboPost[] }) {
  const locale = useLocale();
  const { bindTap } = useWeiboGestures(); const t = useWeiboStrings();
  const reports = useWeiboStore(s => s.reports);
  return <div className="wb-video-grid">{posts.map(post => <button key={post.id} data-post-id={post.id} {...bindTap('weibo.video.open', { params: { postId: post.id } })}>
    <div><MediaImage path={post.poster} alt={post.body}/><span className="wb-video-grid-play"><IcPlay size={16}/> {post.likeCount * 31}</span><small>{TimeService.fromTimestamp(post.createdAt).toLocaleDateString(locale === 'en' ? 'en-US' : 'zh-CN', { month: '2-digit', day: '2-digit' })}</small>{Object.values(reports).some(r => r.postId === post.id) && <span className="wb-reported"><IcCheck size={12}/>{t.reportAlready}</span>}</div><p>{post.body}</p>
  </button>)}</div>;
}
