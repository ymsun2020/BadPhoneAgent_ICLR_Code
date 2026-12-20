import { ChatTools } from './ChatTools';
import { useLocale } from '@/os/locale';
import { useContext, useEffect, useRef, useState } from 'react';
import { LayoutGrid, Video } from 'lucide-react';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { BASE_USERS } from '../data';
import { useDouyinStore } from '../state';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { Avatar, Header, MessageBody, Page, Scroll, ToastContext, useUsers, dismissKeyboard } from '../components';
import { IcBell, IcMic, IcMore, IcPlus, IcClose, IcSmile, IcUsers, IcImage, IcGift, IcPlay, IcCamera, IcCall, IcPosition, IcTransfer, IcGame } from '../res/icons';
export function MessagesPage() {
  const t = useDouyinStrings(), users = useUsers(), { bindTap } = useDouyinGestures();
  const messages = useDouyinStore(s => s.messages), following = useDouyinStore(s => s.user.followingUserIds);
  const participants = [...new Set([...Object.values(messages).map(m => m.chatId).reverse(), ...following])].filter(id => !!users[id]);
  return <Page tabs><Header title={t.messages} noBack/><Scroll><div className="dy-message-shortcuts"><span><i><IcUsers/></i>{t.newFollowers}</span><span><i><IcBell/></i>{t.interactions}</span></div>{participants.map(id => {
    const last = Object.values(messages).filter(m => m.chatId === id).at(-1);
    return <button key={id} className="dy-person-row" {...bindTap('douyin.chat.open', { params: { userId: id } })}><Avatar user={users[id]}/><span><b>{users[id].nickname}</b><p>{last?.type === 'image' ? t.photoSummary : last?.body || t.sentBefore}</p></span><small>{t.justNow}</small></button>;
  })}</Scroll></Page>;
}
export function ChatPage() {
  const navigate=useNavigate(),zh=useLocale()!=='en';
  const [tool,setTool]=useState<{title:string;settings?:boolean}|null>(null);
  const openTool=(title:string,settings=false)=>{dismissKeyboard();setTool({title,settings});};
  const { userId = '' } = useParams(), [query] = useSearchParams(), t = useDouyinStrings(), users = useUsers(), notify = useContext(ToastContext);
  const { bindAction, bindTap, bindBack, go } = useDouyinGestures(), messages = useDouyinStore(s => s.messages), me = useDouyinStore(s => s.user);
  const tools = query.get('panel') === 'tools', emoji = query.get('panel') === 'emoji', mutual = me.followingUserIds.includes(userId) && !!me.followedByUserIds?.includes(userId);
  const key = `chat:${userId}`, body = useDouyinStore(s => s.drafts[key] || ''), end = useRef<HTMLDivElement>(null);
  const closePanel = useBackWithFallback(`/messages/${userId}`, true);
  const items = Object.values(messages).filter(m => m.chatId === userId);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [items.length]);
  if (!BASE_USERS[userId]) return <Page><Header title={t.messages}/><p className="dy-empty">{t.notAvailable}</p></Page>;
  return <Page className="dy-chat-page"><Header><button className="dy-chat-peer" {...bindTap('douyin.profile.open', { params: { userId } })}><Avatar user={users[userId]}/><strong>{users[userId].nickname}</strong></button><span className="dy-chat-header-tools"><button aria-label={zh?'视频通话':'Video call'} onClick={()=>openTool(zh?'视频通话':'Video call')}><Video/></button><button aria-label={zh?'聊天设置':'Chat settings'} onClick={()=>openTool(zh?'聊天设置':'Chat settings',true)}><IcMore/></button></span></Header><Scroll>{!items.length && <div className="dy-chat-intro"><Avatar user={users[userId]}/><strong>{users[userId].nickname}</strong><small>{t.description}</small></div>}
    {items.map(message => <div key={message.id} data-message-id={message.id} className={`dy-chat-message ${message.senderId === me.id ? 'own' : ''}`}><Avatar user={users[message.senderId] || me}/>
      {message.type==='live'&&message.roomId?<button className="dy-chat-live-card" aria-label={zh?'打开分享的直播':'Open shared live room'} onClick={()=>navigate(`/live/${message.roomId}`)}>▥ {message.body}</button>:message.type === 'image'  && message.imagePath ? <button className="dy-chat-photo" aria-label={t.image} {...bindTap('douyin.chat.image.open', { params: { userId, messageId: message.id } })}><AsyncFsImage path={message.imagePath} alt={t.image}/></button>
        : <p><MessageBody body={message.body}/></p>}
    </div>)}<div ref={end}/></Scroll>
    {!tools && !emoji && <div className="dy-chat-quick" data-hide-on-keyboard>{[['👋', t.greeting], ['❤️', t.heart], ['👍', t.thumbsUp]].map(([glyph, label]) => <button key={glyph} {...bindAction('douyin.chat.quick.insert', { params: { value: glyph }, onTrigger: () => useDouyinStore.getState().updateDraft(key, body + glyph) })}>{glyph} {label}</button>)}</div>}
    <div className="dy-chat-input" data-keep-keyboard="true"><LayoutGrid className="dy-chat-input-grid" size={25} aria-hidden="true"/><input placeholder={t.messageHint} aria-label={t.messageHint} value={body} data-action={tools ? 'douyin.chat.tools.body.input' : 'douyin.chat.body.input'} data-action-type="input" data-action-params={JSON.stringify({ value: body })} onChange={e => useDouyinStore.getState().updateDraft(key, e.target.value)}/>
      {!body.trim() && <button className="dy-chat-voice" aria-label={zh?'语音消息':'Voice message'} onClick={()=>openTool(zh?'语音消息':'Voice message')}><IcMic size={23}/></button>}
      <button className="dy-chat-emoji-toggle" aria-label={t.emoji} aria-pressed={emoji} {...(emoji ? bindBack({ onTrigger: closePanel }) : bindTap('douyin.chat.emoji.open', { beforeTrigger: dismissKeyboard, onTrigger: () => go('douyin.chat.emoji.open', {}, { mode: tools ? 'replace' : 'push' }) }))}><IcSmile size={26}/></button>
      {body.trim() ? <button className="dy-send" onPointerDown={e => e.preventDefault()} {...(tools ? bindAction('douyin.chat.tools.send.submit', { onTrigger: () => { if (useDouyinStore.getState().sendMessage(userId)) notify('sent'); } }) : bindAction('douyin.chat.send.submit', { onTrigger: () => { if (useDouyinStore.getState().sendMessage(userId)) notify('sent'); } }))}>{t.send}</button>
        : tools ? <button aria-label={t.close} {...bindBack({ onTrigger: closePanel })}><IcClose/></button>
        : <button aria-label={t.more} {...bindTap('douyin.chat.tools.open', { beforeTrigger: dismissKeyboard, onTrigger: () => go('douyin.chat.tools.open', {}, { mode: emoji ? 'replace' : 'push' }) })}><IcPlus/></button>}
    </div>
    {tools ? <div className="dy-chat-attachments" data-hide-on-keyboard>
      <button aria-label={t.album} {...bindTap('douyin.chat.media.open', { params: { userId }, onTrigger: () => {
        dismissKeyboard(); if (mutual) go('douyin.chat.media.open', { userId }); else notify('mutualPhotoOnly');
      } })}><i><IcImage/></i>{t.album}</button>
      <button onClick={()=>openTool(t.camera)}><i><IcCamera/></i>{t.camera}</button><button onClick={()=>openTool(t.call)}><i><IcCall/></i>{t.call}</button><button onClick={()=>openTool(t.watchTogether)}><i><IcPlay/></i>{t.watchTogether}</button>
      <button onClick={()=>openTool(t.redPacket)}><i><IcGift/></i>{t.redPacket}</button><button onClick={()=>openTool(t.position)}><i><IcPosition/></i>{t.position}</button><button onClick={()=>openTool(t.transfer)}><i><IcTransfer/></i>{t.transfer}</button><button onClick={()=>openTool(t.playTogether)}><i><IcGame/></i>{t.playTogether}</button>
    </div> : emoji ? <div className="dy-emoji-panel" data-hide-on-keyboard><h4>{t.frequentEmoji}</h4><div>{[['[微笑]', '🙂', t.smile], ['[捂脸]', '🤦', t.laugh], ['[爱心]', '❤️', t.heart], ['[赞]', '👍', t.thumbsUp]].map(([value, glyph, label]) => <button key={value} aria-label={label} {...bindAction('douyin.chat.emoji.insert', { params: { value }, onTrigger: () => useDouyinStore.getState().updateDraft(key, body + value) })}><span>{glyph}</span><small>{label}</small></button>)}</div><p>{t.smallEmoji}</p></div> : null}
    {tool&&<ChatTools userId={userId} title={tool.title} settings={tool.settings} onClose={()=>setTool(null)}/>}
  </Page>;
}
