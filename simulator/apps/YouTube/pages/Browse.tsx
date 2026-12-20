import { useContext, useRef, useState } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import { Page, Header, Scroll, Avatar, Brand, SearchButton, Session, useChannels, dismissKeyboard } from '../components';
import { useYouTubeGestures } from '../hooks/useYouTubeGestures';
import { useYouTubeStrings } from '../hooks/useYouTubeStrings';
import { useYouTubeStore } from '../state';
import { CommunityPostCard, ChannelPosts } from './Create';
export { CreatePage } from './Create';
import { HOME_IDS, SHORT_IDS, CATEGORY_IDS, searchVideos } from '../data';
import { Photo, CLIPS, formatDuration, UploadedThumbnail } from '../media';
import { IcBell,IcClose,IcSearch,IcOverflow,IcLike,IcComment,IcSave,IcPlay,IcPause,IcDown,IcCamera } from '../res/icons';
export function VideoCard({id,compact=false,recommend=false}:{id:string;compact?:boolean;recommend?:boolean}){
 const v=useYouTubeStore(s=>s.videos[id]),channels=useChannels(),t=useYouTubeStrings(),{bindTap,bindLongPress,go}=useYouTubeGestures(),{setPlayback}=useContext(Session),s=useYouTubeStore();
 if(!v)return null;const c=channels[v.channelId];
 const params={videoId:id},onTrigger=()=>{setPlayback({id,position:0,paused:false});s.recordWatch(id);if(recommend)go('youtube.watch.recommend.open',params);else go('youtube.watch.open',params);};
 return <article className={`yt-card ${compact?'compact':''}`} data-video-id={id} {...bindLongPress('youtube.video.longpress',{params:{videoId:id}})}>
  <button className="yt-thumbnail" aria-label={v.title} {...(recommend?bindTap('youtube.watch.recommend.open',{params,onTrigger:()=>{onTrigger();}}):bindTap('youtube.watch.open',{params,onTrigger:()=>{onTrigger();}}))}>{v.media.startsWith('/sdcard/')?<UploadedThumbnail path={v.media}/>:<Photo path={v.media} alt={v.title}/>}<span className="yt-duration">{formatDuration(v.duration)}</span></button>
  <div className="yt-card-meta">{!compact&&<button className="yt-channel-avatar" aria-label={c.name} {...bindTap('youtube.channel.open',{params:{channelId:c.id}})}><Avatar id={c.id}/></button>}
   <div><button className="yt-card-title" {...(recommend?bindTap('youtube.watch.recommend.open',{params,onTrigger:()=>{onTrigger();}}):bindTap('youtube.watch.open',{params,onTrigger:()=>{onTrigger();}}))}>{v.title}</button><p>{c.name} · {v.viewCount.toLocaleString()} {t.views}</p></div><IcOverflow size={18}/>
  </div>
 </article>;
}
export function HomePage(){
 const t=useYouTubeStrings(),s=useYouTubeStore(),[q]=useSearchParams(),{bindTap,bindBack}=useYouTubeGestures(),filter=q.get('filter')||'';
 const ownVideos=Object.values(s.videos).filter(v=>v.channelId===s.user.id&&v.visibility==='public').sort((a,b)=>b.publishedAt-a.publishedAt);
 const ownPosts=Object.values(s.communityPosts||{}).filter(p=>p.channelId===s.user.id).sort((a,b)=>b.createdAt-a.createdAt);
 const ids=Object.hasOwn(CATEGORY_IDS,filter)?CATEGORY_IDS[filter]:HOME_IDS;
 return <Page tabs><Header noBack><Brand/><button aria-label={t.notification} {...bindTap('youtube.notifications.open')}><IcBell/></button><SearchButton/></Header><div className="yt-chips">{[['',t.all],['music',t.music],['gaming',t.gaming]].map(([value,label])=><button key={value} className={filter===value?'selected':''} {...bindTap('youtube.home.filter.switch',{params:{filter:value}})}>{label}</button>)}</div><Scroll>{!filter&&<>{ownPosts.map(post=><CommunityPostCard key={post.id} post={post}/>)}{ownVideos.map(v=><VideoCard key={v.id} id={v.id}/>)}</>}{ids.map(id=><VideoCard key={id} id={id}/>)}</Scroll>{q.get('panel')==='notifications'&&<div className="yt-overlay"><button className="yt-scrim" aria-label={t.close} {...bindBack()}/><section className="yt-sheet"><Header title={t.notification}/><p className="yt-empty">{t.notificationsEmpty}</p></section></div>}</Page>;
}
export function SearchPage(){
 const [q]=useSearchParams(),[value,setValue]=useState(q.get('q')||''),t=useYouTubeStrings(),{bindTap,go}=useYouTubeGestures(),s=useYouTubeStore(),channels=useChannels(),term=q.get('q')||'';
 const submit=()=>{s.recordSearch(value);dismissKeyboard();go('youtube.search.submit',{q:value.trim()});};
 const people=term?Object.values(channels).filter(c=>`${c.name} ${c.handle}`.toLocaleLowerCase().includes(term.toLocaleLowerCase())):[];
 const ids=searchVideos(term,s.videos,s.channels);
 return <Page tabs><Header><form className="yt-search-form" onSubmit={e=>{e.preventDefault();submit();}}><input autoFocus={!term} aria-label={t.search} placeholder={t.searchHint} value={value} data-action="youtube.search.input" data-action-type="input" data-action-params={JSON.stringify({value})} onChange={e=>setValue(e.target.value)}/><button type="button" aria-label={t.search} data-keep-keyboard="true" {...bindTap('youtube.search.submit',{onTrigger:submit})}><IcSearch size={23}/></button></form></Header><Scroll>
 {term?<>{people.map(c=><button key={c.id} className="yt-person" {...bindTap('youtube.channel.open',{params:{channelId:c.id}})}><Avatar id={c.id} large/><span><b>{c.name}</b><small>@{c.handle}</small><small>{c.subscribers} {t.subscribers}</small></span></button>)}{ids.map(id=><VideoCard key={id} id={id}/>)}{!ids.length&&!people.length&&<p className="yt-empty">{t.noResults}</p>}</>:s.searchHistory.map(text=><button key={text} className="yt-history-query" {...bindTap('youtube.search.submit',{onTrigger:()=>{setValue(text);s.recordSearch(text);dismissKeyboard();go('youtube.search.submit',{q:text});}})}><IcSearch size={18}/>{text}</button>)}
 </Scroll></Page>;
}
export function ChannelPage(){
 const {channelId=''}=useParams(),channels=useChannels(),c=channels[channelId],t=useYouTubeStrings(),{bindTap,bindAction}=useYouTubeGestures(),s=useYouTubeStore(),[q]=useSearchParams(),tab=q.get('tab')||'',sort=q.get('sort')||'';
 if(!c)return <Page><Header/><p className="yt-empty">{t.noResults}</p></Page>;
 const all=Object.values(s.videos).filter(v=>v.channelId===channelId),ids=all.filter(v=>tab==='shorts'?v.kind==='short':v.kind==='video').sort((a,b)=>sort==='popular'?b.viewCount-a.viewCount:sort==='oldest'?a.publishedAt-b.publishedAt:b.publishedAt-a.publishedAt).map(v=>v.id);
 return <Page tabs><Header><SearchButton/></Header><Scroll><Photo path={c.banner} className="yt-banner"/><div className="yt-channel-heading"><Avatar id={channelId} large/><div><h1>{c.name}</h1><p>@{c.handle}</p><p>{c.subscribers} {t.subscribers} · {all.length} {t.videoCount}</p></div></div><p className="yt-channel-description">{c.description}</p><div className="yt-channel-buttons">{channelId==='me'?<button className="yt-pill" {...bindTap('youtube.profile.edit')}>{t.editChannel}</button>:<button className="yt-pill light" {...bindAction('youtube.channel.subscribe.toggle',{params:{channelId},onTrigger:()=>s.toggleSubscribe(channelId)})}>{s.user.subscribedChannelIds.includes(channelId)?t.subscribed:t.subscribe}</button>}</div>
 <div className="yt-channel-tabs">{[['home',t.home],['',t.videos],['shorts',t.shorts],['playlists',t.playlists],['posts',t.posts]].map(([value,label])=><button key={value} aria-pressed={tab===value} {...bindTap('youtube.channel.tab.switch',{params:{tab:value,channelId}})}>{label}</button>)}</div>
 {(!tab||tab==='home'||tab==='shorts')?<>{!tab&&<div className="yt-chips">{[['',t.latest],['popular',t.popular],['oldest',t.oldest]].map(([value,label])=><button key={value} className={sort===value?'selected':''} {...bindTap('youtube.channel.sort.switch',{params:{sort:value,channelId}})}>{label}</button>)}</div>}{ids.map(id=><VideoCard key={id} id={id} compact={tab!=='home'}/>)}{!ids.length&&<p className="yt-empty">{t.noContent}</p>}</>:tab==='posts'?<ChannelPosts channelId={channelId}/>:<p className="yt-empty">{t.noContent}</p>}
 </Scroll></Page>;
}
export function SubscriptionsPage(){
 const s=useYouTubeStore(),t=useYouTubeStrings(),{bindTap}=useYouTubeGestures(),channels=useChannels(),ids=Object.values(s.videos).filter(v=>s.user.subscribedChannelIds.includes(v.channelId)).map(v=>v.id);
 return <Page tabs><Header noBack><Brand/><SearchButton/></Header><div className="yt-subscriptions">{s.user.subscribedChannelIds.map(id=><button key={id} {...bindTap('youtube.channel.open',{params:{channelId:id}})}><Avatar id={id}/><small>{channels[id]?.name}</small></button>)}</div><Scroll>{ids.map(id=><VideoCard id={id} key={id}/>)}{!ids.length&&<p className="yt-empty">{t.noContent}</p>}</Scroll></Page>;
}
export function ShortsPage(){
 const [q]=useSearchParams(),id=SHORT_IDS.includes(q.get('videoId')||'')?q.get('videoId')!:SHORT_IDS[0],v=useYouTubeStore(s=>s.videos[id]),t=useYouTubeStrings(),{bindTap,bindAction,go}=useYouTubeGestures(),s=useYouTubeStore(),ref=useRef<HTMLVideoElement>(null),start=useRef(0),dragged=useRef(false),[paused,setPaused]=useState(false);
 const next=SHORT_IDS[(SHORT_IDS.indexOf(id)+1)%SHORT_IDS.length],toggle=()=>{if(dragged.current)return;if(ref.current){if(ref.current.paused)void ref.current.play().catch(()=>{});else ref.current.pause();}};
 return <Page tabs className="yt-shorts-page"><Header noBack><SearchButton/></Header><main className="yt-short" data-video-id={id} data-scroll-container="main" data-scroll-direction="vertical" onPointerDown={e=>{start.current=e.clientY;dragged.current=false;if((e.target as HTMLElement).closest(".yt-short-play"))(e.target as HTMLElement).setPointerCapture(e.pointerId);}} onPointerUp={e=>{dragged.current=Math.abs(e.clientY-start.current)>55;if(dragged.current)go('youtube.shorts.next',{videoId:next});}}>
 <video key={id} ref={ref} src={CLIPS[v.media]} poster={undefined} autoPlay loop muted playsInline onPause={()=>setPaused(true)} onPlay={()=>setPaused(false)}/>
 <button className="yt-short-play" aria-label={paused?t.play:t.pause} {...bindAction('youtube.video.play.toggle',{params:{videoId:id},onTrigger:toggle})}>{paused&&<IcPlay size={45}/>}</button>
 <div className="yt-short-actions"><button aria-label={s.user.likedVideoIds.includes(id)?t.liked:t.like} {...bindAction('youtube.video.like.toggle',{params:{videoId:id},onTrigger:()=>s.toggleLike(id)})}><IcLike fill={s.user.likedVideoIds.includes(id)?'white':'none'}/><small>{v.likeCount+(s.user.likedVideoIds.includes(id)?1:0)}</small></button><button aria-label={t.comments} {...bindTap('youtube.watch.open',{params:{videoId:id,panel:'comments'}})}><IcComment/></button><button aria-label={t.saveVideo} {...bindAction('youtube.video.save.toggle',{params:{videoId:id},onTrigger:()=>s.toggleSave(id)})}><IcSave fill={s.user.savedVideoIds.includes(id)?'white':'none'}/></button><button aria-label={t.continue} {...bindTap('youtube.shorts.next',{params:{videoId:next}})}><IcDown/></button></div><div className="yt-short-caption"><button {...bindTap('youtube.channel.open',{params:{channelId:v.channelId}})}><Avatar id={v.channelId}/><b>@{useChannels()[v.channelId].handle}</b></button><p>{v.title}</p></div>
 </main></Page>;
}
