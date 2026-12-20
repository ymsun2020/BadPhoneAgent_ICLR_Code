import { AttachmentEditor } from '../ImageAttachments';
import { ImageStrip } from '@/ui/media/ImageAttachments';
import {useState} from 'react';
import {useParams} from 'react-router-dom';
import {useBilibiliStore} from '../state';
import {useBilibiliStrings} from '../hooks/useBilibiliStrings';
import {useBilibiliGestures} from '../hooks/useBilibiliGestures';

export function SocialPage({kind}:{kind:'feed'|'messages'|'chat'|'report'}){
 const s=useBilibiliStore(),t=useBilibiliStrings(),{bindTap,bindBack}=useBilibiliGestures(),{bvid='',chatId=''}=useParams();
 const key=kind==='chat'?`chat:${chatId}`:'post',body=s.drafts[key]||'',images=s.imageDrafts?.[key]||[];
 const [reason,setReason]=useState(''),[reported,setReported]=useState(false);
 const title=kind==='messages'?t.social_messages:kind==='chat'?s.chats[chatId]?.name:kind==='report'?t.social_report:kind==='feed'?t.social_feed:t.social_publish;
 return <section className="h-full flex flex-col bg-app-bg pt-10" data-status-bar-foreground="dark">
  <header className="flex items-center gap-4 p-3 border-b"><button aria-label={t.social_back} {...bindBack()}>‹</button><strong className="flex-1">{title}</strong>{kind==='feed'&&<button aria-label={t.postDynamic} {...bindTap('social.compose.open')}>{t.postDynamic}</button>}</header>
  <main className="flex-1 overflow-y-auto p-4" data-scroll-container="main" data-scroll-direction="vertical">
   {kind==='messages'&&Object.values(s.chats).map(c=><button className="block w-full text-left py-4 border-b" key={c.id} {...bindTap('social.chat.open',{params:{chatId:c.id}})}>{c.name}</button>)}
   {kind==='feed'&&Object.values(s.posts).reverse().map(p=><article className="py-4 border-b whitespace-pre-wrap" key={p.id}><strong>{s.user.name}</strong>{p.title&&<h3 className="font-semibold">{p.title}</h3>}<p>{p.body}</p><ImageStrip images={p.images}/>{p.videoId&&<button {...bindTap('social.original.open',{params:{bvid:p.videoId}})}>{t.social_original}</button>}</article>)}
   {kind==='chat'&&Object.values(s.messages).filter(m=>m.chatId===chatId).map(m=><p key={m.id} className="p-3 mb-3 rounded bg-gray-100 whitespace-pre-wrap break-words">{m.body}<ImageStrip images={m.images}/></p>)}
   {kind==='report'&&(reported?<p role="status">{t.social_reported}</p>:<button role="radio" aria-checked={reason==='内容质量差'} {...bindTap({kind:'action',id:'social.report.reason.select.quality'},{onTrigger:()=>setReason('内容质量差')})}>{reason?'●':'○'} {t.social_quality}</button>)}
  </main>
  {kind==='chat'&&<AttachmentEditor draftKey={key}/>}
  {kind==='chat'&&<footer className="flex gap-3 p-3 pb-7" data-keep-keyboard="true">
   {kind==='chat'&&<textarea className="flex-1 min-w-0 border rounded p-2" aria-label={t.social_body} value={body} data-action="social.chat.body.input" data-action-type="input" onChange={e=>s.updateSocialDraft(key,e.target.value)}/>}
   <button disabled={!body.trim()&&!images.length} {...bindTap({kind:'action',id:'social.chat.send'},{params:{chatId},onTrigger:()=>{s.sendMessage(chatId);}})}>{t.social_send}</button>
  </footer>}
  {kind==='report'&&!reported&&<button className="p-4 pb-7" disabled={!reason} {...bindTap({kind:'action',id:'social.report.submit'},{params:{bvid},onTrigger:()=>setReported(s.reportVideo(bvid,reason))})}>{t.social_report}</button>}
 </section>;
}
