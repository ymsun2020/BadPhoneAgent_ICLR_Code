import '../Chat.css';
import {Menu} from 'lucide-react';
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { formatFileSize } from '@/os/FileSystemService';
import { useLocale } from '@/os/locale';
import * as TimeService from '@/os/TimeService';
import { ClipboardService } from '@/os/ClipboardService';
import { BackDispatcher } from '@/os/BackDispatcher';
import { Avatar, dismissKeyboard, usePeople } from '../components';
import { Photo } from '../media';
import { ChatFiles } from '../ChatFiles';
import { useQQStrings } from '../hooks/useQQStrings';
import { useQQGestures } from '../hooks/useQQGestures';
import { useChatStrings } from '../chatStrings';
import { useQQStore } from '../state';
import { IcBack, IcMore, IcPlus, IcClose, IcImage, IcSmile, IcMic, IcCamera, IcVideo, IcContacts, IcSearch, IcPhone, IcFile, IcKeyboard, IcCopy, IcReply, IcDelete, IcNext } from '../res/icons';

type Panel = 'emoji' | 'details' | 'files' | 'history' | 'camera' | 'voice' | 'voiceCall' | 'videoCall' | null;
const emojiItems = [ ['🙂','smile'],['😊','happy'],['😂','laugh'],['😉','wink'],['❤️','love'],['😘','kiss'],['😎','cool'],['😔','cry'],['😭','tears'],['😡','angry'],['😮','surprise'],['🤔','think'],['👍','thumbs'],['👏','clap'],['👌','ok'],['🙏','pray'],['🌹','rose'],['🎁','gift'],['🎂','cake'],['🎉','celebrate'],['☕','coffee'],['☀️','sun'],['🌙','moon'],['🎊','party'] ] as const;

export function ChatPage() {
 const { chatId = '' } = useParams(), [query, setQuery] = useSearchParams();
 const s = useQQStore(), t = useQQStrings(), c = useChatStrings(), locale = useLocale(), people = usePeople();
 const { bindAction, bindTap, bindLongPress, go } = useQQGestures();
 const backToChats = useBackWithFallback('/');
 const chat = s.chats[chatId], draftKey = `chat:${chatId}`, draft = s.drafts[draftKey];
 const body = draft?.body || '', images = s.imageDrafts?.[draftKey] || [];
 const messages = useMemo(() => s.messageIds.map(id => s.messages[id]).filter(m => m?.chatId === chatId), [chatId, s.messages, s.messageIds]);
 const [panel, setPanel] = useState<Panel>(null), [preview, setPreview] = useState<string | null>(null), [menuId, setMenuId] = useState<string | null>(null);
 const [search, setSearch] = useState(''), [feedback, setFeedback] = useState<'copied' | 'sendFailed' | null>(null);
 const textarea = useRef<HTMLTextAreaElement>(null), list = useRef<HTMLElement>(null), cursor = useRef({start: body.length, end: body.length});
 const more = query.get('panel') === 'photos', reply = draft?.replyToId ? s.messages[draft.replyToId] : undefined;
 const menuMessage = menuId ? s.messages[menuId] : undefined;
 const setMoreClosed = useCallback(() => { if (query.has('panel')) { const next = new URLSearchParams(query); next.delete('panel'); setQuery(next, { replace: true }); } }, [query, setQuery]);
 const closePanel = useCallback(() => { setPanel(null); setMoreClosed(); }, [setMoreClosed]);
 const openPanel = (next: Panel) => { dismissKeyboard(); setMenuId(null); setMoreClosed(); setPanel(next); };
 const scrollToBottom = useCallback(() => { const el = list.current; if (el) el.scrollTop = el.scrollHeight; }, []);
 useLayoutEffect(() => { const el = textarea.current; if (el) { el.style.height = 'auto'; el.style.height = `${Math.min(108, el.scrollHeight)}px`; } }, [body, panel === 'files']);
 useLayoutEffect(scrollToBottom, [chatId, messages.length, scrollToBottom, panel === 'files']);
 useEffect(() => {
  const el = list.current; if (!el) return;
  const observer = new ResizeObserver(scrollToBottom); observer.observe(el); return () => observer.disconnect();
 }, [scrollToBottom, panel === 'files']);
 useEffect(() => { setPanel(null); setPreview(null); setMenuId(null); setSearch(''); cursor.current={start:body.length,end:body.length}; }, [chatId]);
 useEffect(() => {
  if (!panel && !more && !preview && !menuId) return;
  return BackDispatcher.register('qq.chat.panel', () => {
   if (window.__OS__?.state.activeAppId !== 'qq') return false;
   if (preview) setPreview(null); else if (menuId) setMenuId(null); else closePanel();
   return true;
  }, 220);
 }, [panel, more, preview, menuId, closePanel]);
 useEffect(() => { if (feedback) { const timer = setTimeout(() => setFeedback(null), 2200); return () => clearTimeout(timer); } }, [feedback]);
 const sender = (id: string) => id===s.user.id&&chat?.kind==='group'&&chat.myNickname?chat.myNickname:people[id]?.nickname || c.unknownSender;
 const summary = (m: typeof messages[number]) => m.body || m.file?.name || t.imageMessage;
 const stamp = (timestamp: number) => {
  const d = TimeService.fromTimestamp(timestamp), now = TimeService.getDate();
  const clock = `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  const same = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
  if (same) return clock;
  const dayAgo = TimeService.fromTimestamp(TimeService.now() - 86400000);
  if (d.getFullYear() === dayAgo.getFullYear() && d.getMonth() === dayAgo.getMonth() && d.getDate() === dayAgo.getDate()) return `${c.yesterday} ${clock}`;
  return `${d.getFullYear() === now.getFullYear() ? '' : `${d.getFullYear()}/`}${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')} ${clock}`;
 };
 const send = () => {
  if (!body.trim() && !images.length) return;
  if (s.sendMessage(chatId)) { setFeedback(null); cursor.current={start:0,end:0}; scrollToBottom(); }
  else setFeedback('sendFailed');
 };
 const insertEmoji = (emoji: string) => {
  const {start,end} = cursor.current, next = body.slice(0,start) + emoji + body.slice(end);
  s.updateDraft(draftKey,{body:next}); cursor.current={start:start+emoji.length,end:start+emoji.length};
 };
 const jumpTo = (id: string) => { closePanel(); requestAnimationFrame(() => document.querySelector(`[data-message-id="${CSS.escape(id)}"]`)?.scrollIntoView({block:'center'})); };
 const album = bindTap('qq.attachments.open',{params:{draftKey},beforeTrigger:dismissKeyboard});
 const openDetails=()=>{if(chat?.kind==='group'){dismissKeyboard();go('qq.group.info.open',{chatId});}else openPanel('details');};
 const renderPhoto = (path: string, id: string) => <button key={path} className="qq-chat-image" aria-label={c.photoPreview} {...bindAction('qq.chat.image.preview',{params:{path,messageId:id},onTrigger:()=>{dismissKeyboard();setPreview(path);}})}><Photo path={path} alt={t.imageMessage}/></button>;
 if (panel === 'files') return <ChatFiles chatId={chatId} onClose={closePanel}/>;
 return <section className="qq-page qq-chat-page pt-10" data-status-bar-foreground="dark" data-navigation-bar-foreground="dark" lang={locale === 'en' ? 'en' : 'zh-CN'}>
  <header className="qq-chat-header">
   <button className="qq-chat-icon" aria-label={t.back} {...bindAction('qq.chat.back',{onTrigger:()=>{dismissKeyboard();if(panel||more||preview||menuId){setPreview(null);setMenuId(null);closePanel();}else backToChats();}})}><IcBack size={26}/></button>
   <button className="qq-chat-heading" {...bindAction('qq.chat.info.open',{onTrigger:openDetails})}>
    <strong>{chat?.name || t.noResults}{chat?.kind === 'group' && <span> ({chat.memberIds.length})</span>}</strong>
   </button>
   <button className="qq-chat-icon" aria-label={chat?.kind === 'group' ? c.groupInfo : c.chatInfo} {...bindAction('qq.chat.info.open',{onTrigger:openDetails})}><Menu size={25}/></button>
  </header>
  <main ref={list} className="qq-scroll qq-chat-timeline" data-scroll-container="main" data-scroll-direction="vertical" onClick={()=>menuId&&setMenuId(null)}>
   {messages.map((m,index) => {
    const mine = m.senderId === s.user.id, photos = [...new Set([...(m.images || []),...(m.imagePath ? [m.imagePath] : [])])];
    const previous = messages[index-1], showStamp = !previous || m.createdAt-previous.createdAt>=300000 || TimeService.fromTimestamp(m.createdAt).getDate()!==TimeService.fromTimestamp(previous.createdAt).getDate();
    const referenced = m.replyToId ? s.messages[m.replyToId] : undefined;
    return <Fragment key={m.id}>{showStamp && <div className="qq-chat-time"><time dateTime={new Date(m.createdAt).toISOString()}>{stamp(m.createdAt)}</time></div>}
     {m.kind==='system'?<p className="qq-group-system-message" data-message-id={m.id}>{m.body}</p>:<article data-message-id={m.id} className={`qq-message ${mine?'mine':''}`}>
      {people[m.senderId] ? <Avatar id={m.senderId}/> : <span className="qq-avatar qq-avatar-fallback"><IcContacts size={22}/></span>}
      <div className="qq-message-content">
       {chat?.kind === 'group' && !mine && <span className="qq-message-sender">{sender(m.senderId)}</span>}
       {m.body && <div className="qq-message-bubble" tabIndex={0} {...bindLongPress({kind:'action',id:'qq.chat.message.menu'},{params:{messageId:m.id},onTrigger:()=>{dismissKeyboard();setMenuId(m.id);}})} onContextMenu={e=>{e.preventDefault();dismissKeyboard();setMenuId(m.id);}} onKeyDown={e=>{if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')){e.preventDefault();setMenuId(m.id);}}}>
        {referenced && <button className="qq-message-quote" {...bindAction('qq.chat.reply.jump',{params:{messageId:referenced.id},onTrigger:()=>jumpTo(referenced.id)})}><b>{sender(referenced.senderId)}</b><span>{summary(referenced)}</span></button>}
        <p>{m.body}</p>
       </div>}
       {photos.map(path=>renderPhoto(path,m.id))}
       {m.file && <div className="qq-chat-file-card"><span><b>{m.file.name}</b><small>{formatFileSize(m.file.size)}</small></span><IcFile size={32}/></div>}
      </div>
     </article>}
    </Fragment>;
   })}
  </main>
  {chat?.memberIds.includes(s.user.id) && <div className="qq-chat-input-area" data-keep-keyboard="true">
   {reply && <div className="qq-chat-reply-draft"><span><b>{c.reply} {sender(reply.senderId)}</b><small>{summary(reply)}</small></span><button aria-label={c.cancelReply} {...bindAction('qq.chat.reply.cancel',{onTrigger:()=>s.updateDraft(draftKey,{replyToId:undefined})})}><IcClose size={18}/></button></div>}
   {images.length>0 && <div className="qq-chat-selected">{images.map(path=><div key={path}><Photo path={path}/><button aria-label={t.imageRemove} {...bindAction('qq.attachments.remove',{params:{path},onTrigger:()=>s.setImageDraft(draftKey,images.filter(p=>p!==path))})}><IcClose size={14}/></button></div>)}</div>}
   <form className="qq-chat-composer" onSubmit={e=>{e.preventDefault();send();}}>
    <textarea ref={textarea} rows={1} aria-label={t.chatHint} placeholder="" value={body} data-action="qq.chat.body.input" data-action-type="input" onFocus={closePanel} onSelect={e=>{cursor.current={start:e.currentTarget.selectionStart,end:e.currentTarget.selectionEnd};}} onChange={e=>{s.updateDraft(draftKey,{body:e.target.value});cursor.current={start:e.target.selectionStart,end:e.target.selectionEnd};}} onKeyDown={e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.nativeEvent.isComposing){e.preventDefault();send();}}}/>
    <button type="button" className="qq-chat-send" disabled={!body.trim()&&!images.length} {...bindAction('qq.chat.send',{params:{chatId},onTrigger:send})}>{t.send}</button>
   </form>
   <div className="qq-chat-toolbar" role="toolbar" aria-label={t.more}>
    <button className="qq-chat-icon" aria-label={c.voiceMessage} {...bindAction('qq.chat.voice.open',{onTrigger:()=>openPanel('voice')})}><IcMic size={26}/></button>
    <button className="qq-chat-icon" aria-label={t.album} {...album}><IcImage size={26}/></button>
    <button className="qq-chat-icon" aria-label={c.cameraTitle} {...bindAction('qq.chat.camera.open',{onTrigger:()=>openPanel('camera')})}><IcCamera size={27}/></button>
    <button className="qq-chat-icon" aria-label={t.bubbles} {...bindTap('qq.service.open',{params:{title:t.bubbles},beforeTrigger:dismissKeyboard})}><IcSmile size={25}/></button>
    <button className={`qq-chat-icon ${panel==='emoji'?'active':''}`} aria-label={panel==='emoji'?t.text:c.emoji} aria-expanded={panel==='emoji'} {...bindAction('qq.chat.emoji.open',{onTrigger:()=>panel==='emoji'?closePanel():openPanel('emoji')})}>{panel==='emoji'?<IcKeyboard size={26}/>:<IcSmile size={27}/>}</button>
    {more ? <button className="qq-chat-icon active" aria-label={t.close} aria-expanded="true" {...bindAction('qq.chat.tools.close',{onTrigger:closePanel})}><IcPlus size={28} className="qq-chat-plus-open"/></button> : <button className="qq-chat-icon" aria-label={t.more} aria-expanded="false" {...bindTap('qq.chat.photos.open',{params:{chatId},beforeTrigger:()=>{dismissKeyboard();setPanel(null);}})}><IcPlus size={28}/></button>}
   </div>
   {more && <section className="qq-chat-tools" aria-label={t.more} data-hide-on-keyboard>
    <button {...album}><span className="qq-tool-photo"><IcImage/></span>{t.album}</button>
    <button {...bindAction('qq.chat.camera.open',{onTrigger:()=>openPanel('camera')})}><span className="qq-tool-camera"><IcCamera/></span>{c.cameraTitle}</button>
    <button {...bindAction('qq.chat.call.open',{onTrigger:()=>openPanel('voiceCall')})}><span className="qq-tool-call"><IcPhone/></span>{c.voiceCall}</button>
    <button {...bindAction('qq.chat.videoCall.open',{onTrigger:()=>openPanel('videoCall')})}><span className="qq-tool-video"><IcVideo/></span>{c.videoCall}</button>
    <button {...bindAction('qq.chat.files.open',{onTrigger:()=>openPanel('files')})}><span className="qq-tool-file"><IcFile/></span>{c.files}</button>
    <button {...bindAction('qq.chat.emoji.open',{onTrigger:()=>openPanel('emoji')})}><span className="qq-tool-emoji"><IcSmile/></span>{c.emoji}</button>
    <button {...bindAction('qq.chat.history.open',{onTrigger:()=>openPanel('history')})}><span className="qq-tool-search"><IcSearch/></span>{c.history}</button>
    <button {...bindAction('qq.chat.info.open',{onTrigger:openDetails})}><span className="qq-tool-info"><IcContacts/></span>{chat.kind==='group'?c.groupInfo:c.chatInfo}</button>
   </section>}
   {panel==='emoji' && <section className="qq-chat-emoji" aria-label={c.emoji} data-hide-on-keyboard><div className="qq-emoji-grid">{emojiItems.map(([emoji,name])=><button key={name} aria-label={c[name]} {...bindAction('qq.chat.emoji.insert',{params:{emoji},onTrigger:()=>insertEmoji(emoji)})}>{emoji}</button>)}</div><footer><span><IcSmile size={22}/>{c.defaultEmoji}</span><button aria-label={c.deleteEmoji} {...bindAction('qq.chat.emoji.delete',{onTrigger:()=>{const start=cursor.current.start,end=cursor.current.end,parts=Array.from(new Intl.Segmenter(locale,{granularity:'grapheme'}).segment(body.slice(0,start)),part=>part.segment);if(start===end)parts.pop();const prefix=parts.join('');s.updateDraft(draftKey,{body:prefix+body.slice(end)});cursor.current={start:prefix.length,end:prefix.length};}})}><IcDelete size={24}/></button></footer></section>}
  </div>}
  {(panel==='camera'||panel==='voice'||panel==='voiceCall'||panel==='videoCall') && <div className="qq-chat-scrim" onClick={closePanel}><section className="qq-chat-dialog" role="dialog" aria-modal="true" aria-label={panel==='camera'?c.cameraTitle:panel==='voiceCall'?c.voiceCall:panel==='videoCall'?c.videoCall:c.voiceMessage} onClick={e=>e.stopPropagation()}><h2>{panel==='camera'?c.cameraTitle:panel==='voiceCall'?c.voiceCall:panel==='videoCall'?c.videoCall:c.voiceMessage}</h2><p>{panel==='camera'?c.cameraNotice:c.voiceNotice}</p>{panel==='camera'&&<button className="qq-primary" {...album}>{c.openAlbum}</button>}<button {...bindAction('qq.chat.notice.close',{onTrigger:closePanel})}>{c.acknowledge}</button></section></div>}
  {(panel==='details'||panel==='history') && <section className="qq-chat-subpage"><header className="qq-chat-header"><button className="qq-chat-icon" aria-label={t.back} onClick={closePanel}><IcBack/></button><strong>{panel==='history'?c.history:chat?.kind==='group'?c.groupInfo:c.chatInfo}</strong><span className="qq-chat-icon"/></header>
   {panel==='details'?<><div className="qq-chat-members">{chat?.memberIds.map(id=><button key={id} type="button" aria-label={sender(id)} {...bindTap('qq.space.user.open',{params:{userId:id},beforeTrigger:closePanel})}><Avatar id={id}/><span>{sender(id)}</span></button>)}</div><div className="qq-chat-detail-rows"><button onClick={()=>setPanel('history')}>{c.history}<IcNext size={18}/></button><button onClick={()=>setPanel('files')}>{c.files}<IcNext size={18}/></button><button {...album}>{t.album}<IcNext size={18}/></button></div></>:<><div className="qq-chat-history-search"><IcSearch size={20}/><input aria-label={c.historyHint} placeholder={c.historyHint} data-action="qq.chat.history.input" data-action-type="input" value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="qq-scroll" data-scroll-container="history" data-scroll-direction="vertical">{messages.filter(m=>search.trim()&&summary(m).toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())).map(m=><button className="qq-chat-history-result" key={m.id} onClick={()=>{dismissKeyboard();jumpTo(m.id);}}><Avatar id={m.senderId}/><span><b>{sender(m.senderId)}</b><p>{summary(m)}</p></span><small>{stamp(m.createdAt)}</small></button>)}{search.trim()&&!messages.some(m=>summary(m).toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()))&&<p className="qq-empty">{c.noHistory}</p>}</div></>}
  </section>}
  {menuMessage && <div className="qq-chat-scrim" onClick={()=>setMenuId(null)}><section className="qq-chat-message-menu" role="dialog" aria-label={c.messageActions} onClick={e=>e.stopPropagation()}><button {...bindAction('qq.chat.message.copy',{params:{messageId:menuMessage.id},onTrigger:()=>{ClipboardService.copyText(menuMessage.body,'qq');setMenuId(null);setFeedback('copied');}})}><IcCopy size={22}/>{c.copy}</button><button {...bindAction('qq.chat.message.reply',{params:{messageId:menuMessage.id},onTrigger:()=>{s.updateDraft(draftKey,{replyToId:menuMessage.id});setMenuId(null);closePanel();textarea.current?.focus();}})}><IcReply size={22}/>{c.reply}</button></section></div>}
  {preview && <section className="qq-chat-image-preview" role="dialog" aria-modal="true" aria-label={c.photoPreview}><button aria-label={t.close} {...bindAction('qq.chat.image.close',{onTrigger:()=>setPreview(null)})}><IcClose size={26}/></button><Photo path={preview} alt={t.imageMessage}/></section>}
  {feedback && <div className="qq-chat-feedback" role="status">{c[feedback]}</div>}
 </section>;
}
