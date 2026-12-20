import { AttachmentEditor } from '../ImageAttachments';
import { ImageStrip } from '@/ui/media/ImageAttachments';
import { useContext, useEffect, useRef, useState } from 'react';
import ClipboardService from '@/os/ClipboardService';
import { useParams, useSearchParams } from 'react-router-dom';
import { Page, Scroll, Avatar, Session, useChannels, dismissKeyboard } from '../components';
import { useYouTubeGestures } from '../hooks/useYouTubeGestures';
import { useYouTubeStrings } from '../hooks/useYouTubeStrings';
import { useYouTubeStore, commentKey } from '../state';
import { COMMENTS, HOME_IDS } from '../data';
import { REPORT_REASONS } from '../constants';
import { CLIPS, IMAGES, formatDuration, useVideoSource } from '../media';
import { IcBack,IcClose,IcLike,IcDislike,IcShare,IcMore,IcComment,IcSave,IcReport,IcPlay,IcPause,IcDown,IcSend,IcCheck } from '../res/icons';
import { VideoCard } from './Browse';
function Player({id}:{id:string}){
 const {playback,setPlayback}=useContext(Session),ref=useRef<HTMLVideoElement>(null),v=useYouTubeStore(s=>s.videos[id]),t=useYouTubeStrings(),{bindAction,bindBack}=useYouTubeGestures();
 const source=useVideoSource(v.media);
 const [loaded, setLoaded] = useState({id, seconds: v.duration});
 const duration = loaded.id === id ? loaded.seconds : v.duration;
 const paused=playback.id===id?playback.paused:false;
 useEffect(()=>{const video=ref.current;if(!video)return;if(paused)video.pause();else void video.play().catch(()=>{});},[paused,id]);
 const update=()=>{if(ref.current)setPlayback({id,position:ref.current.currentTime,paused:ref.current.paused});};
 return <div className="yt-player"><video key={id} ref={ref} src={source} poster={IMAGES[v.media]} muted playsInline loop onLoadedMetadata={()=>{const el=ref.current;if(el){const seconds=Number.isFinite(el.duration)&&el.duration>0?el.duration:v.duration;setLoaded({id,seconds});if(playback.id===id)el.currentTime=Math.min(playback.position,seconds);}}} onTimeUpdate={update} onPlay={update} onPause={update}/>
 <button className="yt-minimize" aria-label={t.minimize} {...bindBack()}><IcDown/></button>
 <button className="yt-player-toggle" aria-label={paused?t.play:t.pause} {...bindAction('youtube.video.play.toggle',{params:{videoId:id},onTrigger:()=>setPlayback(p=>({id,position:p.id===id?p.position:0,paused:!paused}))})}>{paused?<IcPlay size={40} fill="white"/>:<IcPause size={35}/>}</button>
 <span className="yt-player-time">{formatTime(playback.id===id?playback.position:0)} / {formatDuration(duration)}</span><input aria-label={t.preview} className="yt-seek" type="range" min={0} max={duration} step={0.1} value={Math.min(duration,playback.id===id?playback.position:0)} data-action="youtube.video.seek.input" data-action-type="input" onChange={e=>{if(ref.current){ref.current.currentTime=Number(e.target.value);update();}}}/>
 </div>;
}
const formatTime = formatDuration;
function CommentsSheet({id}:{id:string}){
 const [q]=useSearchParams(),parent=q.get('panel')==='reply'?q.get('parentCommentId')||'':'',s=useYouTubeStore(),t=useYouTubeStrings(),{bindTap,bindBack,bindAction}=useYouTubeGestures(),channels=useChannels(),{playback}=useContext(Session),key=commentKey(id,parent),body=s.drafts[key]||'',all={...COMMENTS,...s.comments},replyParent=parent?all[parent]:null;
 const items=Object.values(all).filter(c=>c.videoId===id&&(c.parentCommentId||'')===parent);
 if(q.get('order')==='latest')items.reverse();
 const row=(c:typeof items[number],allowReply:boolean)=><div className="yt-comment" key={c.id} data-comment-id={c.id}><Avatar id={c.authorId}/><div><small>@{channels[c.authorId]?.handle} · {t.justNow}</small><p>{c.body}</p><ImageStrip images={c.images}/>{allowReply&&<button aria-label={t.reply} {...bindTap('youtube.reply.open',{params:{videoId:id,parentCommentId:c.id}})}><IcComment size={19}/><small>{Object.values(all).filter(x=>x.parentCommentId===c.id).length||''}</small></button>}</div></div>;
 return <section className="yt-comments-sheet" role="dialog" aria-modal="true" aria-label={parent?t.reply:t.comments}>
 <span className="yt-grabber"/><header>{parent&&<button aria-label={t.back} {...bindBack()}><IcBack/></button>}<h2>{parent?t.reply:t.comments}</h2><button aria-label={t.close} {...bindBack()}><IcClose/></button></header>
 {!parent&&<div className="yt-chips"><button className={!q.get('order')?'selected':''} {...bindTap('youtube.comments.sort.switch',{params:{order:''}})}>{t.popular}</button><button className={q.get('order')==='latest'?'selected':''} {...bindTap('youtube.comments.sort.switch',{params:{order:'latest'}})}>{t.latest}</button></div>}
 <div className="yt-comments-list" data-scroll-container="comments" data-scroll-direction="vertical">{replyParent&&row(replyParent,false)}{items.map(c=>row(c,!parent))}{!items.length&&!parent&&<p className="yt-empty">{t.emptyComments}</p>}</div>
 <AttachmentEditor draftKey={key}/><div className="yt-composer" data-keep-keyboard="true"><div className="yt-composer-row"><Avatar id="me"/><textarea rows={1} aria-label={parent?t.addReply:t.addComment} placeholder={parent?t.addReply:t.addComment} value={body} data-action="youtube.comment.body.input" data-action-type="input" data-action-params={JSON.stringify({videoId:id,parentCommentId:parent,value:body})} onChange={e=>s.updateDraft(key,e.target.value)}/><button aria-label={t.timestamp} {...bindAction('youtube.comment.timestamp.append',{params:{videoId:id},onTrigger:()=>s.updateDraft(key,body+formatTime(playback.position)+' ')})}>{formatTime(playback.position)}<small>＋</small></button><button aria-label={t.send} className="yt-send" disabled={!body.trim()&&!s.imageDrafts?.[key]?.length} {...bindAction('youtube.comment.send.submit',{params:{videoId:id,parentCommentId:parent},onTrigger:()=>{if(s.comment(id,parent))dismissKeyboard();}})}><IcSend size={23}/></button></div>
 <div className="yt-emoji">{['❤️','😂','🎉','😢','😮','😅','😊'].map(emoji=><button key={emoji} aria-label={emoji} {...bindAction('youtube.comment.emoji.append',{params:{videoId:id,value:emoji},onTrigger:()=>s.updateDraft(key,body+emoji)})}>{emoji}</button>)}</div></div>
 </section>;
}
function ReportSheet({id}:{id:string}){
 const [q]=useSearchParams(),panel=q.get('panel'),reason=q.get('reason')||'',s=useYouTubeStore(),t=useYouTubeStrings(),{bindTap,bindBack,go}=useYouTubeGestures(),valid=REPORT_REASONS.some(r=>r===reason),body=s.drafts[`report:${id}`]||'';
 return <section className="yt-report-sheet" role="dialog" aria-modal="true" aria-label={t.report}><span className="yt-grabber"/><header><button aria-label={t.back} {...bindBack()}><IcBack/></button><h2>{t.report}</h2><button aria-label={t.close} {...bindBack()}><IcClose/></button></header>
 <div className="yt-report-body">{panel==='reported'?<div className="yt-report-success"><IcCheck size={50}/><h2>{t.reported}</h2><p>{t.reportThanks}</p></div>:panel==='reportDetails'?<><h2>{t.reportDetails}</h2><p>{t.reportDetailsHelp}</p><textarea rows={7} placeholder={t.addDetails} aria-label={t.addDetails} value={body} data-action="youtube.report.details.input" data-action-type="input" onChange={e=>s.updateDraft(`report:${id}`,e.target.value)}/></>:<><h2>{t.reportQuestion}</h2><p>{t.reportHelp}</p><div role="radiogroup" aria-label={t.report}>{REPORT_REASONS.map(r=><button role="radio" aria-checked={reason===r} key={r} {...bindTap('youtube.report.reason.select',{params:{reason:r,videoId:id}})}><span className={`yt-radio ${reason===r?'checked':''}`}/>{t[r]}</button>)}</div></>}</div>
 <footer data-keep-keyboard="true">{panel==='reported'?<button className="yt-pill light" {...bindTap('youtube.report.done',{onTrigger:()=>go('youtube.report.done',{videoId:id},{popTo:`/watch/${id}?panel=more`,popToInclusive:true,mode:'replace'})})}>{t.done}</button>:panel==='reportDetails'?<button className="yt-pill light" disabled={!valid} {...bindTap('youtube.report.submit',{onTrigger:()=>{if(s.report(id,reason)){dismissKeyboard();go('youtube.report.submit',{videoId:id});}}})}>{t.report}</button>:<button className="yt-pill light" disabled={!valid} {...bindTap('youtube.report.continue',{params:{videoId:id}})}>{t.continue}</button>}</footer></section>;
}
export function WatchPage(){
 const {videoId=''}=useParams(),v=useYouTubeStore(s=>s.videos[videoId]),t=useYouTubeStrings(),s=useYouTubeStore(),{bindTap,bindAction,bindBack}=useYouTubeGestures(),[q]=useSearchParams(),panel=q.get('panel'),channels=useChannels(),[copied,setCopied]=useState(false);
 const recordWatch=s.recordWatch;
 useEffect(()=>{recordWatch(videoId);},[videoId,recordWatch]);
 if(!v)return <Page><p className="yt-empty">{t.noResults}</p></Page>;
 const comments=Object.values({...COMMENTS,...s.comments}).filter(c=>c.videoId===videoId),c=channels[v.channelId],liked=s.user.likedVideoIds.includes(videoId);
 return <Page className="yt-watch"><Player id={videoId}/><Scroll><div className="yt-watch-info"><h1>{v.title}</h1><p>@{c.handle} · {v.viewCount.toLocaleString()} {t.views}</p><div className="yt-watch-actions"><button aria-label={c.name} {...bindTap('youtube.channel.open',{params:{channelId:c.id}})}><Avatar id={c.id}/></button>{c.id===s.user.id?<button className="yt-pill light" {...bindTap('youtube.channel.open',{params:{channelId:c.id}})}>{t.viewChannel}</button>:<button className="yt-pill light" {...bindAction('youtube.channel.subscribe.toggle',{params:{channelId:c.id},onTrigger:()=>s.toggleSubscribe(c.id)})}>{s.user.subscribedChannelIds.includes(c.id)?t.subscribed:t.subscribe}</button>}<span className="yt-spacer"/><button aria-label={liked?t.liked:t.like} aria-pressed={liked} {...bindAction('youtube.video.like.toggle',{params:{videoId},onTrigger:()=>s.toggleLike(videoId)})}><IcLike fill={liked?'white':'none'}/></button><button aria-label={t.dislike} aria-pressed={s.user.dislikedVideoIds.includes(videoId)} {...bindAction('youtube.video.dislike.toggle',{params:{videoId},onTrigger:()=>s.toggleDislike(videoId)})}><IcDislike/></button><button aria-label={t.share} {...bindTap('youtube.share.open',{params:{videoId}})}><IcShare/></button><button aria-label={t.more} {...bindTap('youtube.more.open',{params:{videoId}})}><IcMore/></button></div>
 <button className="yt-comment-preview" {...bindTap('youtube.comments.open',{params:{videoId}})}><b>{t.comments} {comments.length}</b><p>{comments[comments.length-1]?.body||t.addComment}</p></button></div>{HOME_IDS.filter(id=>id!==videoId).map(id=><VideoCard key={id} id={id} recommend/>)}</Scroll>
 {(panel==='comments'||panel==='reply')&&<CommentsSheet id={videoId}/>}
 {(panel==='more'||panel==='share')&&<div className="yt-overlay"><button className="yt-scrim" aria-label={t.close} {...bindBack()}/><section className="yt-sheet" role="dialog" aria-label={panel==='share'?t.share:t.more}><span className="yt-grabber"/>{panel==='more'?<><button {...bindAction('youtube.video.save.toggle',{params:{videoId},onTrigger:()=>s.toggleSave(videoId)})}><IcSave/>{s.user.savedVideoIds.includes(videoId)?t.savedVideo:t.saveVideo}</button><button {...bindTap('youtube.report.open',{params:{videoId}})}><IcReport/>{t.report}</button></>:<button {...bindAction('youtube.share.copy.submit',{onTrigger:()=>{ClipboardService.copyText(`https://www.youtube.com/watch?v=${videoId}`);setCopied(true);}})}><IcShare/>{copied?t.copied:t.copyLink}</button>}</section></div>}
 {['report','reportDetails','reported'].includes(panel||'')&&<ReportSheet id={videoId}/>}
 </Page>;
}
