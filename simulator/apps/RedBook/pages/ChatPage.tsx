import { useEffect, useRef } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import * as TimeService from '@/os/TimeService';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { Photo } from '../components/Photo';
import { useRedBookStrings } from '../hooks/useRedBookStrings';
import { useRedBookGestures } from '../hooks/useRedBookGestures';
import { useRedBookStore, EMPTY_MEDIA_DRAFT } from '../state';
import { useRedBookView } from '../data/view';
import { IcNavBack, IcMore, IcAddCircle, IcImage, IcSmile } from '../res/icons';

export function ChatPage() {
  const {userId = ''} = useParams(), [q] = useSearchParams(), t = useRedBookStrings(), {bindTap, bindBack} = useRedBookGestures();
  const blocked=useRedBookStore(s=>s.blockedUserIds?.includes(userId||''));
  const user = useRedBookStore(s => s.user), chats = useRedBookStore(s => s.chats), key = `chat:${userId}`;
  const draft = useRedBookStore(s => s.mediaDrafts[key] || EMPTY_MEDIA_DRAFT), view = useRedBookView();
  const chat = chats.find(c => c.userId === userId), target = userId === user.id ? user : view.usersById[userId];
  const title = chat?.username || target?.name, avatar = chat?.avatar || target?.avatar || '', bottom = useRef<HTMLDivElement>(null);
  const attachments = q.get('panel') === 'attachments';
  useEffect(() => {bottom.current?.scrollIntoView({block: 'end'});}, [chat?.messages.length]);
  if (!title) return <div className="rb-empty">{t.user_not_found}</div>;
  return <div className="rb-chat-page">
    <header className="rb-header"><button aria-label={t.cancel} {...bindBack()}><IcNavBack/></button><Photo src={avatar} className="rb-avatar"/><b>{title}{chat?.kind === 'group' ? ` (${chat.memberIds?.length || 0})` : ''}</b><button aria-label={t.media_chat_details} {...bindTap('chat.settings.open', {params: {userId}})}><IcMore/></button></header>
    <div className="rb-chat-messages" data-scroll-container="main" data-scroll-direction="vertical">
      {(chat?.messages || []).map(message => {
        const self = message.senderId === user.id, sender = self ? user : view.usersById[message.senderId];
        return <div className={`rb-chat-message ${self ? 'self' : ''}`} key={message.id} data-message-id={message.id}>
          <Photo src={sender?.avatar || avatar} className="rb-avatar"/><div>
            {!self && chat?.kind === 'group' && <small>{sender?.name || t.media_member}</small>}
            {message.type === 'image' ? <Photo src={message.imagePath || message.content} className="rb-chat-photo" alt={t.media_photo}/> : <p>{message.content}</p>}
            <small>{TimeService.fromTimestamp(message.timestamp).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</small>
          </div>
        </div>;
      })}<div ref={bottom}/>
    </div>
    {blocked&&<p className="rb-empty">你已将对方加入黑名单，解除后可继续发送消息</p>}
    <div className="rb-chat-input" data-keep-keyboard="true"><input disabled={blocked} aria-label={t.message} placeholder={t.message} value={draft.content} data-action="chat.message.input" data-action-type="input" onChange={e => useRedBookStore.getState().updateMediaDraft(key, {content: e.target.value})}/><span><IcSmile/></span>
      {draft.content.trim() ? <button className="rb-primary" disabled={blocked} {...bindTap({kind: 'action', id: 'chat.message.send'}, {params: {chatId: userId}, onTrigger: () => {const s = useRedBookStore.getState(); s.sendMessage(userId, s.mediaDrafts[key]?.content || '');}})}>{t.detailpage_send}</button> : <button disabled={blocked} aria-label={t.media_attachments} {...bindTap('chat.attachments.open', {params: {userId}, beforeTrigger: () => KeyboardService.hide()})}><IcAddCircle size={28}/></button>}
    </div>
    {attachments && <div className="rb-chat-attachments"><button {...bindTap('chat.media.open', {params: {chatId: userId}, beforeTrigger: () => KeyboardService.hide()})}><IcImage size={30}/><span>{t.media_album}</span></button></div>}
  </div>;
}
