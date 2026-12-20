import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { ImageStrip } from '@/ui/media/ImageAttachments';
import { useEffect, useRef } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useWeiboStore } from '../state';
import { EMPTY_DRAFT } from '../data';
import { useWeiboGestures } from '../hooks/useWeiboGestures';
import { useWeiboStrings } from '../hooks/useWeiboStrings';
import { Page, Header, Scroll, Avatar, useContent, dismissKeyboard } from '../components';
import { IcAt, IcComment, IcLike, IcKeyboard, IcMore, IcMic, IcSmile, IcImage } from '../res/icons';

export function MessagesPage() {
  const t = useWeiboStrings(), { bindTap } = useWeiboGestures(), { users } = useContent();
  const chats = useWeiboStore(s => s.chats), messages = useWeiboStore(s => s.messages);
  return <Page tabs><Header title={t.messages} noBack/><Scroll><div className="wb-message-shortcuts"><span><i className="blue"><IcAt/></i>{t.mentions}</span><span><i className="green"><IcComment/></i>{t.comment}</span><span><i className="orange"><IcLike/></i>{t.like}</span></div>{Object.values(chats).map(chat => <button className="wb-chat-row" key={chat.id} {...bindTap('weibo.chat.open', { params: { chatId: chat.id } })}><Avatar user={users[chat.participantId]}/><span><b>{users[chat.participantId].nickname}</b><p>{messages[chat.messageIds.at(-1) || '']?.body || (messages[chat.messageIds.at(-1) || '']?.images?.length ? t.image : '')}</p></span><small>{t.justNow}</small></button>)}</Scroll></Page>;
}
export function ChatPage() {
  const { chatId = '' } = useParams(), [query] = useSearchParams();
  const chat = useWeiboStore(s => s.chats[chatId]), messages = useWeiboStore(s => s.messages), user = useWeiboStore(s => s.user);
  const key = `chat:${chatId}`, images=useWeiboStore(s=>s.imageDrafts?.[key]), draft = useWeiboStore(s => s.drafts[key] || EMPTY_DRAFT), { users } = useContent();
  const t = useWeiboStrings(), { bindTap, bindAction } = useWeiboGestures(), lastMessage = useRef<HTMLDivElement>(null);
  useEffect(() => { lastMessage.current?.scrollIntoView({ block: 'end' }); }, [chat?.messageIds.length]);
  if (!chat) return <Page><Header title={t.messages}/><p className="wb-empty">{t.noResult}</p></Page>;
  const recipient = users[chat.participantId], service=chat.participantId==='secretary', textMode=!service||query.get('mode')==='text';
  return <Page className="wb-chat-page"><Header title={recipient.nickname}/><Scroll>{service&&<p className="wb-chat-date">{t.welcome}</p>}{chat.messageIds.map(id => { const message = messages[id], own = message.senderId === user.id; return <div className={`wb-chat-message ${own ? 'own' : ''}`} key={id}><Avatar user={own ? user : recipient}/><p>{message.body}<ImageStrip images={message.images}/></p></div>; })}<div ref={lastMessage}/></Scroll>
    <div className="wb-chat-input" data-keep-keyboard="true">{service&&<button className="wb-icon" aria-label={textMode ? t.menuMode : t.textMode} {...bindTap('weibo.chat.mode.switch', { params: { chatId, mode: textMode ? 'menu' : 'text' }, beforeTrigger: dismissKeyboard })}>{textMode ? <IcMore/> : <IcKeyboard/>}</button>}{textMode ? <><span className="wb-chat-mic"><IcMic size={22}/></span><input aria-label={t.greetings} placeholder={t.greetings} value={draft.body} data-action="weibo.chat.body.input" data-action-type="input" data-action-params={JSON.stringify({ value: draft.body })} onChange={e => useWeiboStore.getState().updateDraft(key, { body: e.target.value })}/><span><IcSmile size={22}/></span><button className="wb-send" disabled={!draft.body.trim()&&!images?.length} onPointerDown={e => e.preventDefault()} {...bindAction('weibo.chat.send.submit', { onTrigger: () => useWeiboStore.getState().sendMessage(chatId) })}>{t.send}</button></> : <div className="wb-service-menu"><button {...bindTap('weibo.chat.mode.switch', { params: { chatId, mode: 'text' } })}>{t.faq}</button><button {...bindTap('weibo.chat.mode.switch', { params: { chatId, mode: 'text' } })}>{t.selfService}</button><button {...bindTap('weibo.chat.mode.switch', { params: { chatId, mode: 'text' } })}>{t.customerService}</button></div>}</div>
    {textMode && <div className="wb-chat-photo-panel" data-hide-on-keyboard>
      <button className="wb-chat-album" {...bindTap('weibo.attachments.open', { params: { draftKey: key }, beforeTrigger: dismissKeyboard })}><span><IcImage size={32}/></span>{t.imageGallery}</button>
      {(images || []).map(path => <div className="wb-chat-photo" key={path}><AsyncFsImage path={path} alt={t.imageGallery}/><button aria-label={t.imageRemove} {...bindAction('weibo.attachments.remove', { params: { path }, onTrigger: () => useWeiboStore.getState().setImageDraft(key, (images || []).filter(p => p !== path)) })}>×</button></div>)}
    </div>}
  </Page>;
}
