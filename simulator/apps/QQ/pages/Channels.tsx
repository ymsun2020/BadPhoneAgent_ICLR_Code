import {useEffect, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {MessageCircle, Smile, Share2, MoreHorizontal, Copy, X, ChevronLeft, ChevronRight, Search} from 'lucide-react';
import {useLocale} from '@/os/locale';
import {useAppStrings} from '@/os/useAppStrings';
import {ClipboardService} from '@/os/ClipboardService';
import {Page, Header, Scroll, MainHeader, AccountDrawer, dismissKeyboard} from '../components';
import {Photo} from '../media';
import {useQQStrings} from '../hooks/useQQStrings';
import {useQQGestures} from '../hooks/useQQGestures';
import {useQQStore} from '../state';
import {CHANNEL_POSTS, CHANNEL_REACTIONS} from '../data/channelSeed';
import './Channels.css';

const zh = {views:'浏览',react:'表态',commentHint:'说说你的想法…',copy:'复制内容',copied:'已复制',photo:'查看图片',previous:'上一张',next:'下一张',end:'已经到底啦',searchHint:'搜索频道、作者或内容',count:'条评论'};
const en: typeof zh = {views:'Views',react:'React',commentHint:'Add a comment…',copy:'Copy content',copied:'Copied',photo:'View photo',previous:'Previous photo',next:'Next photo',end:'You’re all caught up',searchHint:'Search channels, authors or posts',count:'comments'};

export function ChannelsPage(){
 const s=useQQStore(),t=useQQStrings(),c=useAppStrings(zh,en),english=useLocale()==='en';
 const [q,setQuery]=useSearchParams(),{bindTap,bindAction,bindBack,go}=useQQGestures();
 const panel=q.get('panel'),postId=q.get('postId')||'',searching=panel==='search';
 const selected=CHANNEL_POSTS.find(p=>p.id===postId),overlay=!!selected&&['comments','share','photo'].includes(panel||'');
 const [draft,setDraft]=useState(''),[copied,setCopied]=useState(false),[searchInput,setSearchInput]=useState(q.get('q')||'');
 useEffect(()=>{setDraft('');setCopied(false);},[postId,panel]);
 const query=searchInput.trim().toLocaleLowerCase();
 const posts=CHANNEL_POSTS.filter(p=>!searching||!query||[p.author,p.channel,p.channelEn,p.body,p.bodyEn].some(v=>v.toLocaleLowerCase().includes(query)));
 const number=(n:number)=>english?(n>=1000?`${(n/1000).toFixed(1).replace(/\.0$/,'')}k`:String(n)):(n>=10000?`${(n/10000).toFixed(1).replace(/\.0$/,'')}万`:String(n));
 const caption=(p:typeof CHANNEL_POSTS[number])=>english?p.bodyEn:p.body;
 const imageIndex=selected?Math.max(0,Math.min(selected.images.length-1,Math.trunc(Number(q.get('index')))||0)):0;
 const comments=selected?s.channelComments?.[selected.id]||[]:[];
 const send=()=>{if(s.commentOnChannel(postId,draft)){setDraft('');dismissKeyboard();}};
 return <Page tabs className="qq-channels-page">
  <div className="qq-channel-underlay" inert={overlay||panel==='account'}>
   {searching?<Header><form className="qq-search-form" onSubmit={e=>{e.preventDefault();const next=new URLSearchParams(q);next.set('q',searchInput);setQuery(next,{replace:true});dismissKeyboard();}}><input autoFocus aria-label={t.channelSearch} placeholder={c.searchHint} value={searchInput} onChange={e=>setSearchInput(e.target.value)}/><button type="submit" aria-label={t.search}><Search size={20}/></button></form></Header>:<MainHeader/>}
   <Scroll className="qq-channel-feed">
    {posts.map(post=>{
     const reaction=s.channelReactions?.[post.id],hasReaction=typeof reaction==='number';
     const count=post.comments.length+(s.channelComments?.[post.id]?.length||0);
     const total=post.reactions.reduce((sum,n)=>sum+n,0)+(hasReaction?1:0);
     return <article className="qq-channel-card" key={post.id} data-channel-post-id={post.id}>
      <header className="qq-channel-author"><Photo path={post.avatar} alt={post.author}/><div><strong>{post.author}</strong><small># {english?post.channelEn:post.channel}</small></div><button aria-label={t.more} {...bindTap('qq.channel.share.open',{params:{postId:post.id}})}><MoreHorizontal size={20}/></button></header>
      <p className="qq-channel-body">{caption(post)}</p>
      <div className={`qq-channel-images qq-channel-images-${post.images.length}`}>
       {post.images.map((path,index)=><button key={path} aria-label={`${c.photo} ${index+1}`} {...bindTap('qq.channel.photo.open',{params:{postId:post.id,index}})}><Photo path={path} alt={`${english?post.channelEn:post.channel} ${index+1}`}/></button>)}
      </div>
      <div className="qq-channel-reactions" aria-label={c.react}>
       {CHANNEL_REACTIONS.map((emoji,index)=><button key={emoji} aria-label={`${c.react} ${emoji}`} aria-pressed={reaction===index} {...bindAction('qq.channel.react',{params:{postId:post.id,reaction:index},onTrigger:()=>{s.reactToChannel(post.id,index);}})}><span>{emoji}</span>{number(post.reactions[index]+(reaction===index?1:0))}</button>)}
      </div>
      <footer className="qq-channel-actions"><small>{c.views}{english?' ':''}{number(post.views)}</small><button aria-label={c.react} aria-pressed={hasReaction} {...bindAction('qq.channel.react',{params:{postId:post.id,reaction:hasReaction?reaction:0},onTrigger:()=>{s.reactToChannel(post.id,hasReaction?reaction:0);}})}><Smile size={21}/>{number(total)}</button><button aria-label={`${t.comment} ${count}`} {...bindTap('qq.channel.comments.open',{params:{postId:post.id}})}><MessageCircle size={20}/>{count}</button><button aria-label={t.repost} {...bindTap('qq.channel.share.open',{params:{postId:post.id}})}><Share2 size={20}/>{number(post.shares)}</button></footer>
     </article>;
    })}
    <p className="qq-channel-end">{posts.length?c.end:t.noResults}</p>
   </Scroll>
  </div>
  <AccountDrawer/>
  {overlay&&selected&&<div className={`qq-channel-scrim ${panel==='photo'?'qq-channel-photo-scrim':''}`}>
   <button className="qq-channel-backdrop" aria-label={t.close} {...bindBack()}/>
   {panel==='comments'&&<section className="qq-channel-sheet" role="dialog" aria-modal="true" aria-label={t.comments}>
    <header><strong>{selected.comments.length+comments.length} {c.count}</strong><button aria-label={t.close} {...bindBack()}><X size={22}/></button></header>
    <div className="qq-channel-comment-list" data-scroll-container="channel-comments" data-scroll-direction="vertical">
     {selected.comments.map((comment,index)=><div className="qq-channel-comment" key={index}><span className="qq-channel-comment-avatar">{comment.author.slice(0,1)}</span><div><strong>{comment.author}</strong><p>{english?comment.bodyEn:comment.body}</p></div></div>)}
     {comments.map(comment=><div className="qq-channel-comment" key={comment.id}><Photo path={s.user.avatar} className="qq-channel-comment-avatar"/><div><strong>{comment.authorId===s.user.id?s.user.nickname:t.user}</strong><p>{comment.body}</p></div></div>)}
    </div>
    <form className="qq-channel-comment-form" data-action="qq.channel.comment.send" onSubmit={e=>{e.preventDefault();send();}}><input aria-label={t.comment} placeholder={c.commentHint} maxLength={500} value={draft} onChange={e=>setDraft(e.target.value)}/><button type="submit" className="qq-primary" data-keep-keyboard="true" disabled={!draft.trim()}>{t.send}</button></form>
   </section>}
   {panel==='share'&&<section className="qq-channel-sheet qq-channel-share" role="dialog" aria-modal="true" aria-label={t.repost}><header><strong>{t.repost}</strong><button aria-label={t.close} {...bindBack()}><X size={22}/></button></header><p>{caption(selected)}</p><button className="qq-channel-copy" {...bindAction('qq.channel.copy',{params:{postId},onTrigger:()=>{ClipboardService.copyText(`${selected.author}\n${caption(selected)}`,'qq');setCopied(true);}})}><Copy size={24}/>{c.copy}</button>{copied&&<p role="status">{c.copied}</p>}</section>}
   {panel==='photo'&&<section className="qq-channel-photo" data-status-bar-foreground="light" data-navigation-bar-foreground="light" role="dialog" aria-modal="true" aria-label={c.photo}><header><button aria-label={t.close} {...bindBack()}><X/></button><span>{imageIndex+1} / {selected.images.length}</span></header><Photo path={selected.images[imageIndex]} alt={c.photo}/><footer><button aria-label={c.previous} disabled={imageIndex===0} onClick={()=>go('qq.channel.photo.open',{postId,index:imageIndex-1},{mode:'replace'})}><ChevronLeft/></button><button aria-label={c.next} disabled={imageIndex===selected.images.length-1} onClick={()=>go('qq.channel.photo.open',{postId,index:imageIndex+1},{mode:'replace'})}><ChevronRight/></button></footer></section>}
  </div>}
 </Page>;
}
