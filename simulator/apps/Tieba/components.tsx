import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, Orbit, MessageCircle, UserRound, X, PenLine, Bookmark, ThumbsUp, Share2 } from 'lucide-react';
import { useLocale } from '../../os/locale';
import { BackDispatcher } from '../../os/BackDispatcher';
import { KeyboardService } from '../../os/keyboard/KeyboardService';
import { AsyncFsImage } from '../../os/components/AsyncFsImage';
import { ClipboardService } from '../../os/ClipboardService';
import { useTiebaStore } from './state';
import { getForum, type Post } from './data';
import populationSource from './assets/population-forum-source.png';
import englishSource from './assets/english-forum-source.png';
import kaoyanSource from './assets/kaoyan-forum-source.png';
// Show the unmodified source screenshot's forum artwork through a CSS viewport.
const forumArtwork: Record<string, {
    src: string;
    x: number;
    y: number;
    width: number;
    height: number;
    size: number;
}> = { population: { src: populationSource, x: 40, y: 342, width: 1260, height: 2800, size: 220 }, english: { src: englishSource, x: 40, y: 342, width: 1260, height: 2800, size: 220 }, kaoyan: { src: kaoyanSource, x: 140, y: 185, width: 1256, height: 2760, size: 64 } };
export const useZh = () => useLocale() !== 'en';
export const back = () => BackDispatcher.handleBack();
export function Photo({ src, alt = '' }: {
    src: string;
    alt?: string;
}) { return src.startsWith('/sdcard/') ? <AsyncFsImage path={src} alt={alt}/> : <img src={src} alt={alt}/>; }
export function Header({ title, children }: {
    title: string;
    children?: React.ReactNode;
}) { const zh = useZh(); return <header className="tie-header"><button aria-label={zh ? '返回' : 'Back'} onClick={back}><ArrowLeft size={24}/></button><h1>{title}</h1>{children ?? <span />}</header>; }
export function Avatar({ text = '吧', large = false }: {
    text?: string;
    large?: boolean;
}) { return <span className={`tie-avatar${large ? ' large' : ''}`}>{text.slice(0, 1)}</span>; }
export function ForumIcon({ id, size = 48 }: {
    id: string;
    size?: number;
}) { const forum = getForum(id); const art = forumArtwork[id], scale = art ? size / art.size : 1; return <span role="img" aria-label={forum?.name} className={`tie-forum-icon ${id}`} style={{ width: size, height: size, color: forum?.color, fontSize: size * .55, borderRadius: size * .2, ...(art ? { backgroundImage: `url(${art.src})`, backgroundSize: `${art.width * scale}px ${art.height * scale}px`, backgroundPosition: `${-art.x * scale}px ${-art.y * scale}px`, backgroundRepeat: "no-repeat" } : {}) }}>{art ? null : forum?.icon ?? '吧'}</span>; }
export function ForumBackdrop({id}:{id:string}){const art=forumArtwork[id];if(!art||id==='kaoyan')return null;return <span aria-hidden="true" className="tie-forum-scenery" style={{backgroundImage:`linear-gradient(to bottom,transparent 55%,#142552),url(${art.src})`,backgroundSize:'100% 100%,907.2px 2016px',backgroundPosition:'0 0,-216px -100.8px'}}/>;}
export function ForumBannerArtwork({id,index}:{id:string;index:number}){const art=forumArtwork[id];if(!art||id==='kaoyan')return null;const scale=164/580;return <span aria-hidden="true" className="tie-source-banner" style={{backgroundImage:`url(${art.src})`,backgroundSize:`${1260*scale}px ${2800*scale}px`,backgroundPosition:`${-(index?640:40)*scale}px ${-930*scale}px`}}/>;}
export function Tabs({ active }: {
    active: string;
}) { const navigate = useNavigate(), zh = useZh(); return <nav className="tie-tabs" data-hide-on-keyboard>{[['/', zh ? '首页' : 'Home', Home], ['/forums', zh ? '进吧' : 'Forums', Orbit], ['/compose', zh ? '发帖' : 'Post', PenLine], ['/messages', zh ? '消息' : 'Messages', MessageCircle], ['/me', zh ? '我的' : 'Me', UserRound]].map(([route, label, Icon]) => { const I = Icon as typeof Home; return <button key={String(route)} className={active === route ? 'active' : ''} onClick={() => navigate(String(route), { replace: true })}><I size={23}/><span>{String(label)}</span></button>; })}</nav>; }
export function Modal({ title, onClose, children }: {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
}) { const zh = useZh(); useEffect(() => BackDispatcher.register('tieba.modal', () => { if (window.__OS__?.state.activeAppId !== 'tieba')
    return false; onClose(); return true; }, 220), [onClose]); return <div className="tie-overlay" onClick={onClose}><section className="tie-dialog" role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()}><header><h2>{title}</h2><button aria-label={zh ? '关闭' : 'Close'} onClick={onClose}><X size={20}/></button></header>{children}</section></div>; }
export function PostCard({ post, showForum = false, featured = false }: {
    post: Post;
    showForum?: boolean;
    featured?: boolean;
}) { const navigate = useNavigate(), zh = useZh(), replies = useTiebaStore(s => s.replies), liked = useTiebaStore(s => s.likedPosts.includes(post.id)); const relevant = replies.filter(r => r.postId === post.id); return <article className={`tie-post-card${featured ? ' featured' : ''}`} data-post-id={post.id}><button className="tie-card-author" onClick={() => navigate(`/forum/${post.forumId}`)}>{showForum ? <ForumIcon id={post.forumId} size={32}/> : <Avatar text={post.author}/>}<span><strong>{showForum ? getForum(post.forumId)?.name : post.author}</strong><small>{post.owned ? (zh ? '刚刚' : 'Just now') : (zh ? '分享兴趣，发现同好' : 'Share your interests')}</small></span><span className="tie-level">Lv.3</span></button><button className="tie-card-main" onClick={() => navigate(`/post/${post.id}`)}><h2>{featured && <em>{zh ? '头条' : 'Top'}</em>}{post.title}</h2>{!featured && <p>{post.body}</p>}{post.images.length > 0 && <div className="tie-card-images">{post.images.slice(0, 3).map((src, i) => <Photo key={i} src={src}/>)}</div>}</button>{featured && <div className="tie-featured-replies">{relevant.slice(0, 3).map(reply => <button key={reply.id} onClick={() => navigate(`/post/${post.id}`)}><small>{reply.author}</small><p>{reply.body}</p></button>)}<button className="tie-inline-reply" onClick={() => navigate(`/post/${post.id}?reply=1`)}>{zh ? '快来参与吧友讨论' : 'Join the discussion'}</button></div>}<footer><button aria-label={zh ? '分享帖子' : 'Share post'} onClick={() => { ClipboardService.copyText(`https://tieba.baidu.com/p/${post.id}`, 'tieba'); navigate(`/post/${post.id}?share=1`); }}><Share2 size={17}/>{zh ? '分享' : 'Share'}</button><button aria-label={zh ? '查看回帖' : 'View replies'} onClick={() => navigate(`/post/${post.id}#replies`)}><MessageCircle size={18}/>{relevant.length}</button><button aria-label={zh ? '点赞帖子' : 'Like post'} aria-pressed={liked} onClick={() => useTiebaStore.getState().toggleLike(post.id)}><ThumbsUp size={18}/>{post.likes + Number(liked)}</button></footer></article>; }
export function Empty({ children }: {
    children: React.ReactNode;
}) { return <p className="tie-empty">{children}</p>; }
export function navigateClean(navigate: ReturnType<typeof useNavigate>, route: string, replace = false) { document.activeElement instanceof HTMLElement && document.activeElement.blur(); KeyboardService.hide(); navigate(route, { replace }); }
