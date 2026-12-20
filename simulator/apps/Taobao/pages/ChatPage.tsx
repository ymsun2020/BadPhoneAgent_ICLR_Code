import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Ellipsis, Mic, Plus, ShoppingBag, Smile, X } from 'lucide-react';
import { BackDispatcher } from '@/os/BackDispatcher';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useLocale } from '@/os/locale';
import { useTaobaoStore } from '../state';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { ConversationAvatar } from './MessagesPage';
import './Messages.css';

const ChatPage: React.FC = () => {
  const { id = '' } = useParams();
  const zh = useLocale() === 'zh-Hans';
  const { bindTap, bindBack } = useTaobaoGestures();
  const conversation = useTaobaoStore(s => s.conversations.find(item => item.id === id));
  const draft = useTaobaoStore(s => s.chatDrafts[id] || '');
  const [panel, setPanel] = useState<'emoji' | 'service' | 'shop' | 'more' | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { useTaobaoStore.getState().markConversationRead(id); }, [id]);
  useEffect(() => { bottom.current?.scrollIntoView({ block: 'end' }); }, [id, conversation?.messages.length]);
  useEffect(() => {
    if (!input.current) return;
    input.current.style.height = 'auto';
    input.current.style.height = `${Math.min(input.current.scrollHeight, 100)}px`;
  }, [draft]);
  useEffect(() => {
    if (!panel) return;
    return BackDispatcher.register('taobao.chat.panel', () => {
      if (window.__OS__?.state.activeAppId !== 'taobao') return false;
      setPanel(null); return true;
    }, 220);
  }, [panel]);

  const setDraft = (text: string) => useTaobaoStore.getState().setChatDraft(id, text);
  const send = () => { useTaobaoStore.getState().sendChatMessage(id); setPanel(null); };
  const togglePanel = (next: typeof panel) => { KeyboardService.hide(); input.current?.blur(); setPanel(current => current === next ? null : next); };
  const insertQuestion = (text: string) => { setDraft(text); setPanel(null); input.current?.focus(); };
  const questions = zh ? ['请问什么时候发货？', '请问商品有哪些规格？', '请问如何申请售后？'] : ['When will my order ship?', 'What options are available?', 'How can I get after-sales support?'];

  if (!conversation) return <div className="tb-chat-page"><header className="tb-chat-header"><button aria-label={zh ? '返回' : 'Back'} {...bindBack()}><ArrowLeft/></button><strong>{zh ? '消息' : 'Messages'}</strong></header><p className="tb-msg-empty">{zh ? '会话不存在' : 'Conversation not found'}</p></div>;

  return <div className="tb-chat-page" data-status-bar-foreground="dark">
    <header className="tb-chat-header">
      <button aria-label={zh ? '返回' : 'Back'} {...bindBack()}><ArrowLeft/></button>
      <div className="tb-chat-heading"><h1>{conversation.title}</h1>{conversation.category === 'shop' && <p>{zh ? '真实体验分5.0' : 'Service rating 5.0'}<span aria-label={zh ? '五星' : 'Five stars'}>★★★★★</span></p>}</div>
      {conversation.category === 'shop' && <button className="tb-chat-shop" {...bindTap({ kind: 'action', id: 'chat.shop.open' }, { onTrigger: () => togglePanel('shop') })}>{zh ? '店铺' : 'Shop'}</button>}
      <button aria-label={zh ? '聊天设置' : 'Chat settings'} {...bindTap({ kind: 'action', id: 'chat.settings.open' }, { onTrigger: () => togglePanel('more') })}><Ellipsis/></button>
    </header>
    <main className="tb-chat-history no-scrollbar" data-scroll-container="main" data-scroll-direction="vertical" aria-label={zh ? '聊天记录' : 'Chat history'}>
      <div className="tb-chat-notice">{zh ? '交易沟通请认准店铺官方客服' : 'Contact the official shop for order support'}</div>
      {conversation.messages.map((message, index) => <React.Fragment key={message.id}>
        {(index === 0 || conversation.messages[index - 1].timeLabel !== message.timeLabel) && <div className="tb-chat-time">{message.timeLabel}</div>}
        {message.sender === 'system' ? <div className="tb-chat-notice" data-message-id={message.id}>{message.text}</div> : <article className={`tb-chat-message${message.sender === 'user' ? ' self' : ''}`} data-message-id={message.id}>
          {message.sender !== 'user' && <ConversationAvatar conversation={conversation} small/>}
          <div className="tb-chat-message-content">{message.sender !== 'user' && <small>{zh ? '店铺客服' : 'Customer service'}</small>}<p>{message.text}</p>{message.sender === 'user' && <small className="tb-chat-sent">{zh ? '已发送' : 'Sent'}</small>}</div>
        </article>}
      </React.Fragment>)}
      <div ref={bottom}/>
    </main>
    <footer className="tb-chat-footer" data-keep-keyboard="true">
      <div className="tb-chat-shortcuts no-scrollbar" data-hide-on-keyboard><button onClick={() => togglePanel('service')}><span>❖</span>{zh ? '自助服务' : 'Self service'}</button><button onClick={() => insertQuestion(questions[0])}>{zh ? '发货时间' : 'Shipping'}</button><button onClick={() => insertQuestion(questions[1])}>{zh ? '商品咨询' : 'Product questions'}</button><button onClick={() => insertQuestion(questions[2])}>{zh ? '售后服务' : 'After-sales'}</button></div>
      <div className="tb-chat-composer">
        <span className="tb-chat-mic" aria-hidden="true"><Mic size={23}/></span>
        <div className="tb-chat-input"><textarea ref={input} rows={1} aria-label={zh ? '发送消息' : 'Message'} value={draft} maxLength={2000} data-action="chat.message.input" data-action-type="input" data-action-params={JSON.stringify({ id })} onFocus={() => setPanel(null)} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); send(); } }}/><button aria-label={zh ? '表情' : 'Emoji'} {...bindTap({ kind: 'action', id: 'chat.emoji.open' }, { onTrigger: () => togglePanel('emoji') })}><Smile size={25}/></button></div>
        {draft.trim() ? <button className="tb-chat-send" {...bindTap({ kind: 'action', id: 'chat.message.send' }, { params: { id }, onTrigger: send })}>{zh ? '发送' : 'Send'}</button> : <><button className="tb-chat-bag" aria-label={zh ? '购物车' : 'Cart'} {...bindTap('chat.cart.open', { beforeTrigger: () => KeyboardService.hide() })}><ShoppingBag size={25}/></button><button className="tb-chat-plus" aria-label={zh ? '更多服务' : 'More services'} {...bindTap({ kind: 'action', id: 'chat.services.open' }, { onTrigger: () => togglePanel('service') })}><Plus size={28}/></button></>}
      </div>
      {panel === 'emoji' && <div className="tb-chat-emoji">{['😊', '👍', '🙏', '❤️', '🌹', '🤝', '😁', '🎉'].map(emoji => <button key={emoji} aria-label={emoji} onClick={() => setDraft(`${useTaobaoStore.getState().chatDrafts[id] || ''}${emoji}`)}>{emoji}</button>)}</div>}
      {panel === 'service' && <div className="tb-chat-services"><strong>{zh ? '常见问题' : 'Common questions'}</strong>{questions.map(question => <button key={question} onClick={() => insertQuestion(question)}>{question}</button>)}</div>}
    </footer>
    {(panel === 'shop' || panel === 'more') && <div className="tb-msg-overlay" onClick={() => setPanel(null)}><section className="tb-msg-sheet" role="dialog" aria-modal="true" aria-label={panel === 'shop' ? conversation.title : zh ? '聊天设置' : 'Chat settings'} onClick={event => event.stopPropagation()}><header><strong>{panel === 'shop' ? conversation.title : zh ? '聊天设置' : 'Chat settings'}</strong><button aria-label={zh ? '关闭' : 'Close'} onClick={() => setPanel(null)}><X/></button></header>{panel === 'shop' ? <div className="tb-chat-shop-details"><ConversationAvatar conversation={conversation}/><p>{zh ? '欢迎光临，有任何商品问题都可以在这里咨询。' : 'Welcome. Ask us about products and orders here.'}</p><button onClick={() => { setPanel(null); input.current?.focus(); }}>{zh ? '联系店铺客服' : 'Contact customer service'}</button></div> : <button className="tb-msg-contact" onClick={() => { setDraft(''); setPanel(null); }}>{zh ? '清空输入内容' : 'Clear message draft'}</button>}</section></div>}
  </div>;
};

export default ChatPage;
