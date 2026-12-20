import { ClipboardService } from '@/os/ClipboardService';
import { useInstagramFormat, POST_LIKES } from '../format';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import { Page, Header, Scroll, Avatar, usePeople, dismissKeyboard } from '../components';
import { Photo, VIDEOS, IMAGES } from '../media';
import { PhotoCarousel } from '../components/PhotoCarousel';
import { HOME_POST_IDS, REEL_POST_IDS } from '../data';
import { useInstagramStore, commentKey } from '../state';
import { useInstagramStrings } from '../hooks/useInstagramStrings';
import { useInstagramGestures } from '../hooks/useInstagramGestures';
import type { Post } from '../types';
import { IcPlus, IcHeart, IcComment, IcSave, IcSend, IcMore, IcClose, IcPlay, IcSearch, IcReels, IcGrid } from '../res/icons';
function PostActions({post, origin = 'post'}: {post: Post; origin?: string}) {
 const s = useInstagramStore(), t = useInstagramStrings(), {bindAction,bindTap} = useInstagramGestures();
 const liked = s.user.likedPostIds.includes(post.id), saved = s.user.savedPostIds.includes(post.id), fmt=useInstagramFormat();
 return <div className="ig-post-actions">
  <button aria-label={liked ? t.liked : t.like} aria-pressed={liked} className={liked ? 'ig-liked' : ''} {...bindAction('instagram.post.like.toggle',{params:{postId:post.id},onTrigger:()=>s.toggleLike(post.id)})}><IcHeart fill={liked ? 'currentColor' : 'none'} size={27}/>{origin==='reels'&&<span className="ig-reel-count">{fmt.number((POST_LIKES[post.id]||0)+Number(liked))}</span>}</button>
  <button aria-label={t.comments} {...bindTap('instagram.comment.open',{params:{postId:post.id,origin}})}><IcComment size={27}/></button>
  <button aria-label={t.sharePost} {...bindTap('instagram.share.open',{params:{postId:post.id,origin}})}><IcSend size={27}/></button>
  <button className="ig-push" aria-label={saved ? t.saved : t.save} aria-pressed={saved} {...bindAction('instagram.post.save.toggle',{params:{postId:post.id},onTrigger:()=>s.toggleSave(post.id)})}><IcSave size={26} fill={saved ? 'currentColor' : 'none'}/></button>
 </div>;
}
export function PostCard({post, origin = 'post'}: {post: Post; origin?: string}) {
 const people = usePeople(), person = people[post.authorId], t = useInstagramStrings(), {bindTap,bindAction} = useInstagramGestures(), s = useInstagramStore(), fmt=useInstagramFormat(), [expanded,setExpanded]=useState(false);
 const count=Object.values(s.comments).filter(c=>c.postId===post.id).length;
 return <article className="ig-post" data-post-id={post.id}>
  <div className="ig-post-header"><button className="ig-person-link" {...bindTap('instagram.profile.open',{params:{userId:post.authorId}})}><Avatar id={post.authorId}/><span><b>{person.username}</b><small>{post.authorId===s.user.id ? fmt.time(post.createdAt) : t.recommended}</small></span></button>{post.authorId !== s.user.id && <button className="ig-pill" {...bindAction('instagram.user.follow.toggle',{params:{userId:post.authorId},onTrigger:()=>s.toggleFollow(post.authorId)})}>{s.user.followingUserIds.includes(post.authorId) ? t.following : t.follow}</button>}<button className="ig-more-button" aria-label={t.options} {...bindTap('instagram.options.open',{params:{postId:post.id,origin}})}><IcMore size={20}/></button></div>
  {post.video?<video className="ig-post-photo" src={VIDEOS[post.video]} poster={IMAGES[post.images[0]]} controls muted playsInline preload="none"/>:<PhotoCarousel images={post.images}/>}
  <PostActions post={post} origin={origin}/>
  <div className="ig-like-count">{fmt.number((POST_LIKES[post.id]||0)+Number(s.user.likedPostIds.includes(post.id)))} {t.likes}</div>
  <div className={`ig-caption ${expanded ? '' : 'ig-caption-collapsed'}`}><b>{person.username}</b>{' '}{post.caption}</div>{post.caption.length>100&&!expanded&&<button className="ig-caption-more" onClick={()=>setExpanded(true)}>{t.more}</button>}
  <button className="ig-comments-link" {...bindTap('instagram.comment.open',{params:{postId:post.id,origin}})}>{count ? t.viewAllComments.replace('{count}',fmt.number(count)) : t.addComment}</button>
  <small className="ig-age">{fmt.time(post.createdAt)}</small>
 </article>;
}
export function CommentsSheet() {
 const [q] = useSearchParams(), route = useParams(), {pathname} = useLocation(), s = useInstagramStore(), people = usePeople(), t = useInstagramStrings(), {bindBack,bindTap,bindAction} = useInstagramGestures();
 const postId = q.get('postId') || route.postId || '', parentId = q.get('parentCommentId'), parent = parentId ? s.comments[parentId] : null;
 const fmt=useInstagramFormat(),[expanded,setExpanded]=useState<Record<string,boolean>>({});
 const origin = pathname === '/' ? 'home' : pathname === '/reels' ? 'reels' : 'post';
 const key = commentKey(postId,parentId), body = s.drafts[key] || '', comments = Object.values(s.comments).filter(c=>c.postId===postId), ref = useRef<HTMLTextAreaElement>(null);
 useEffect(() => { if (q.get('panel') === 'reply') ref.current?.focus(); },[q]);
 if (!['comments','reply'].includes(q.get('panel') || '') || !s.posts[postId]) return null;
 return <div className="ig-overlay"><button className="ig-scrim" aria-label={t.close} {...bindBack()}/><section className="ig-sheet" role="dialog" aria-modal="true" aria-label={t.comments}>
  <span className="ig-grabber"/><header><b>{t.comments}</b><button aria-label={t.close} {...bindBack()}><IcClose size={22}/></button></header>
  <div className="ig-comment-scroll" data-scroll-container="comments" data-scroll-direction="vertical">
   {!comments.length && <div className="ig-empty"><h2>{t.noComments}</h2><p>{t.firstComment}</p></div>}
   {comments.filter(c=>!c.parentCommentId).map(c=><div key={c.id} data-comment-id={c.id} className="ig-comment-thread">
    {[c,...comments.filter(reply=>reply.parentCommentId===c.id && (expanded[c.id] ?? parentId===c.id))].map((item,index)=><div className={`ig-comment ${index ? 'ig-reply' : ''}`} data-comment-id={index ? item.id : undefined} key={item.id}><Avatar id={item.authorId}/><div><b>{people[item.authorId].username}</b><small>{fmt.time(item.createdAt)}</small><p>{item.body}</p><button {...bindTap('instagram.reply.open',{params:{postId,parentCommentId:c.id,origin}})}>{t.reply}</button></div><IcHeart size={13}/></div>)}
   {comments.some(reply=>reply.parentCommentId===c.id)&&<button className="ig-replies-toggle" data-action="instagram.comment.replies.toggle" onClick={()=>setExpanded(v=>({...v,[c.id]:!(v[c.id]??parentId===c.id)}))}>{(expanded[c.id]??parentId===c.id)?t.hideReplies:t.replyCount.replace('{count}',String(comments.filter(reply=>reply.parentCommentId===c.id).length))}</button>}
   </div>)}
  </div>
  <div className="ig-emoji-row" data-keep-keyboard="true">{['❤️','🙌','🔥','👏','😢','😍','😮','😂'].map(emoji=><button key={emoji} aria-label={emoji} onPointerDown={e=>e.preventDefault()} {...bindAction('instagram.comment.emoji.insert',{params:{postId,emoji},onTrigger:()=>{s.updateDraft(key,body+emoji);ref.current?.focus();}})}>{emoji}</button>)}</div>
  {parent && <div className="ig-reply-target">{t.replying} {people[parent.authorId].username}<button aria-label={t.cancel} {...bindBack()}><IcClose size={16}/></button></div>}
  <div className="ig-comment-compose" data-keep-keyboard="true"><Avatar id="me"/><textarea ref={ref} rows={1} aria-label={t.addComment} placeholder={t.addComment} data-action="instagram.comment.body.input" data-action-type="input" data-action-params={JSON.stringify({postId,parentCommentId:parentId || '',value:body})} value={body} onChange={e=>s.updateDraft(key,e.target.value)}/><button className="ig-blue" disabled={!body.trim()} {...bindAction('instagram.comment.send.submit',{params:{postId,parentCommentId:parentId || ''},onTrigger:()=>{ if (s.comment(postId,parentId)) dismissKeyboard(); }})}>{t.send}</button></div>
 </section></div>;
}
export function HomePage() {
 const s = useInstagramStore(), t = useInstagramStrings(), {bindTap} = useInstagramGestures();
 return <Page tabs><header className="ig-home-header"><button aria-label={t.create} {...bindTap('instagram.create.open')}><IcPlus size={30}/></button><span className="ig-wordmark">Instagram</span><IcHeart size={29}/></header><Scroll>
  <div className="ig-stories">{['me','maya','leo','nina'].map(id=><div key={id} className={id==='me'?'':'ig-story-ring'}><div className="ig-story-picture"><Avatar id={id} large/>{id==='me'&&<span className="ig-story-add"><IcPlus size={17}/></span>}</div><span className="ig-story-label">{id==='me'?t.yourStory:({maya:'maya.wanders',leo:'leo.afterhours',nina:'nina.frames'}[id])}</span></div>)}</div>
  {[...s.user.postIds].reverse().concat(HOME_POST_IDS).map(id=>s.posts[id] && <PostCard key={id} post={s.posts[id]} origin="home"/>)}
 </Scroll><CommentsSheet/><PostMenu/></Page>;
}
export function PostPage() { const {postId=''}=useParams(), post=useInstagramStore(s=>s.posts[postId]),t=useInstagramStrings(); return <Page><Header title={t.posts}/><Scroll>{post ? <PostCard post={post}/> : <div className="ig-empty">{t.noPosts}</div>}</Scroll><CommentsSheet/><PostMenu/></Page>; }
export function PostGrid({ids}: {ids:string[]}) { const posts=useInstagramStore(s=>s.posts),{bindTap}=useInstagramGestures(),t=useInstagramStrings(); return <div className="ig-grid">{ids.filter(id=>posts[id]).map(id=><button key={id} data-post-id={id} aria-label={posts[id].caption || t.posts} {...bindTap('instagram.post.open',{params:{postId:id}})}><Photo path={posts[id].images[0]}/>{(posts[id].video||posts[id].images.length>1)&&<span className="ig-grid-badge">{posts[id].video?<IcReels size={19}/>:<IcGrid size={18}/>}</span>}</button>)}</div>; }
export function ExplorePage() {
 const [q,setQ]=useState(''),s=useInstagramStore(), people=usePeople(),t=useInstagramStrings(),{bindTap}=useInstagramGestures();
 const needle=q.trim().toLowerCase(),candidates=HOME_POST_IDS.flatMap((id,i)=>REEL_POST_IDS[i]?[id,REEL_POST_IDS[i]]:[id]);
 const ids=candidates.filter((id,i)=>candidates.findIndex(other=>s.posts[other]?.images[0]===s.posts[id]?.images[0])===i).filter(id=>s.posts[id] && `${s.posts[id].caption} ${people[s.posts[id].authorId]?.username || ''}`.toLowerCase().includes(needle));
 return <Page tabs><div className="ig-search"><IcSearch size={21}/><input aria-label={t.search} placeholder={t.search} value={q} data-action="instagram.search.input" data-action-type="input" data-action-params={JSON.stringify({value:q})} onChange={e=>setQ(e.target.value)}/></div><Scroll>{q && Object.values(people).filter(p=>`${p.username} ${p.name}`.toLowerCase().includes(needle)).map(p=><button className="ig-person-row" key={p.id} {...bindTap('instagram.profile.open',{params:{userId:p.id}})}><Avatar id={p.id}/><span><b>{p.username}</b><small>{p.name}</small></span></button>)}<PostGrid ids={ids}/>{!ids.length && <div className="ig-empty">{t.noResults}</div>}</Scroll></Page>;
}
function Reel({post,active}: {post:Post;active:boolean}) {
 const ref=useRef<HTMLVideoElement>(null),[paused,setPaused]=useState(false),t=useInstagramStrings(),{bindAction,bindTap}=useInstagramGestures(),people=usePeople(),[q]=useSearchParams();
 useEffect(()=>{if(active&&!paused&&!q.has('panel'))void ref.current?.play().catch(()=>{});else ref.current?.pause();},[active,paused,q]);
 return <article className="ig-reel" data-post-id={post.id} data-active={active}><video ref={ref} src={active ? VIDEOS[post.video!] : undefined} poster={IMAGES[post.images[0]]} preload="none" muted loop playsInline/><button className="ig-reel-play" aria-label={t.play} {...bindAction('instagram.reel.play.toggle',{params:{postId:post.id},onTrigger:()=>setPaused(p=>!p)})}>{paused&&<IcPlay size={50}/>}</button><div className="ig-reel-info"><button {...bindTap('instagram.profile.open',{params:{userId:post.authorId}})}><Avatar id={post.authorId}/><b>{people[post.authorId].username}</b></button><p>{post.caption}</p></div><PostActions post={post} origin="reels"/></article>;
}
export function ReelsPage() {
 const s=useInstagramStore(),t=useInstagramStrings(),[index,setIndex]=useState(0),ref=useRef<HTMLDivElement>(null),drag=useRef<{y:number;top:number;moved:boolean}|null>(null),suppress=useRef(false),[q]=useSearchParams();
 const ids = REEL_POST_IDS.filter(id => !!s.posts[id]);
 return <Page tabs><Header title={t.reels} noBack/><div ref={ref} inert={q.has("panel") ? true : undefined} className="ig-reels" data-scroll-container="main" data-scroll-direction="vertical" onScroll={e=>setIndex(Math.round(e.currentTarget.scrollTop/e.currentTarget.clientHeight))}
  onPointerDown={e=>{if(e.pointerType==='mouse' && (e.target as HTMLElement).closest('.ig-reel-play'))drag.current={y:e.clientY,top:e.currentTarget.scrollTop,moved:false};}}
  onPointerMove={e=>{if(!drag.current)return;const delta=drag.current.y-e.clientY;if(Math.abs(delta)>12){drag.current.moved=true;e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.scrollTop=drag.current.top+delta;}}}
  onPointerUp={e=>{const d=drag.current;drag.current=null;if(!d?.moved)return;suppress.current=true;const next=Math.max(0,Math.min(ids.length-1,Math.round(d.top/e.currentTarget.clientHeight)+(d.y-e.clientY>0?1:-1)));e.currentTarget.scrollTo({top:next*e.currentTarget.clientHeight,behavior:'smooth'});}}
  onPointerCancel={()=>{drag.current=null;}} onClickCapture={e=>{if(suppress.current){suppress.current=false;e.stopPropagation();e.preventDefault();}}}>
  {ids.map((id,i)=><Reel key={id} post={s.posts[id]} active={i===index}/>)}</div><CommentsSheet/><PostMenu/></Page>;
}

/** Query-backed sheets close correctly using the Android Back action. */
function PostMenu() {
 const [q]=useSearchParams(),route=useParams(),s=useInstagramStore(),people=usePeople(),t=useInstagramStrings(),{bindBack,bindTap,bindAction}=useInstagramGestures();
 const postId=q.get('postId')||route.postId||'',post=s.posts[postId],panel=q.get('panel'),[copied,setCopied]=useState(false);
 useEffect(()=>setCopied(false),[panel,postId]);
 if(!post||!['share','options'].includes(panel||''))return null;
 const saved=s.user.savedPostIds.includes(postId);
 return <div className="ig-overlay"><button className="ig-scrim" aria-label={t.close} {...bindBack()}/><section className="ig-sheet ig-action-sheet" role="dialog" aria-modal="true" aria-label={panel==='share'?t.sharePost:t.options}>
 <span className="ig-grabber"/><header><b>{panel==='share'?t.sharePost:t.options}</b><button aria-label={t.close} {...bindBack()}><IcClose size={22}/></button></header>
 <div className="ig-sheet-preview"><Avatar id={post.authorId}/><p><b>{people[post.authorId].username}</b><br/>{post.caption}</p></div>
 <button {...bindAction('instagram.post.copy',{params:{postId},onTrigger:()=>{ClipboardService.copyText(`${people[post.authorId].username}\n${post.caption}`,'instagram');setCopied(true);}})}><IcSend/>{t.copy}</button>
 {panel==='options'&&<><button {...bindAction('instagram.post.save.toggle',{params:{postId},onTrigger:()=>s.toggleSave(postId)})}><IcSave fill={saved?'currentColor':'none'}/>{saved?t.saved:t.save}</button><button {...bindTap('instagram.profile.open',{params:{userId:post.authorId}})}><IcGrid/>{t.viewProfile}</button></>}
 {copied&&<div role="status">{t.copied}</div>}</section></div>;
}
