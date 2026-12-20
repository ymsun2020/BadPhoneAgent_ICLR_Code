import React, { useEffect, useState } from 'react';
import { Bell, BrushCleaning, ChevronRight, Plus, Search, Truck, X } from 'lucide-react';
import { BackDispatcher } from '@/os/BackDispatcher';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useLocale } from '@/os/locale';
import TabBar from '../components/TabBar';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStore } from '../state';
import type { TaobaoConversation } from '../types';
import './Messages.css';

export function ConversationAvatar({ conversation, small = false }: { conversation: TaobaoConversation; small?: boolean }) {
  return <span className={`tb-msg-avatar${small ? ' small' : ''}`} style={{ background: conversation.avatarColor }} aria-hidden="true">{conversation.avatarText}</span>;
}

const MessagesPage: React.FC = () => {
  const zh = useLocale() === 'zh-Hans';
  const { bindTap } = useTaobaoGestures();
  const conversations = useTaobaoStore(s => s.conversations);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [contactsOpen, setContactsOpen] = useState(false);
  const unread = conversations.reduce((total, item) => total + item.unread, 0);
  const visible = conversations.filter(item => `${item.title} ${item.messages.map(message => message.text).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  const merchant = conversations.find(item => item.category === 'shop');
  const reminder = conversations.find(item => item.category === 'service') || conversations[0];

  useEffect(() => {
    if (!contactsOpen && !searchOpen) return;
    return BackDispatcher.register('taobao.messages.panel', () => {
      if (window.__OS__?.state.activeAppId !== 'taobao') return false;
      if (contactsOpen) setContactsOpen(false);
      else { setSearchOpen(false); setQuery(''); }
      return true;
    }, 220);
  }, [contactsOpen, searchOpen]);

  const open = (item: TaobaoConversation) => bindTap('messages.chat.open', {
    params: { id: item.id }, beforeTrigger: () => { setContactsOpen(false); KeyboardService.hide(); },
  });

  const closeSearch = () => { setSearchOpen(false); setQuery(''); KeyboardService.hide(); };

  return <div className="tb-messages-page" data-status-bar-foreground="dark">
    <header className="tb-msg-header">
      <div className="tb-msg-toolbar">
        <h1>{zh ? '消息' : 'Messages'}{unread > 0 && <small>({unread > 99 ? '99+' : unread})</small>}</h1>
        <button aria-label={zh ? '搜索消息' : 'Search messages'} {...bindTap({ kind: 'action', id: 'messages.search.open' }, { onTrigger: () => searchOpen ? closeSearch() : setSearchOpen(true) })}><Search /></button>
        <button aria-label={zh ? '全部已读' : 'Mark all read'} {...bindTap({ kind: 'action', id: 'messages.readAll' }, { onTrigger: () => useTaobaoStore.getState().markAllConversationsRead() })}><BrushCleaning /></button>
        <button aria-label={zh ? '发起聊天' : 'Start a chat'} {...bindTap({ kind: 'action', id: 'messages.contacts.open' }, { onTrigger: () => setContactsOpen(true) })}><Plus /></button>
      </div>
      {searchOpen && <div className="tb-msg-search"><Search size={18}/><input autoFocus aria-label={zh ? '搜索会话' : 'Search conversations'} placeholder={zh ? '搜索联系人和聊天记录' : 'Search contacts and messages'} value={query} data-action="messages.search.input" data-action-type="input" onChange={event => setQuery(event.target.value)}/><button aria-label={zh ? '关闭搜索' : 'Close search'} onClick={closeSearch}><X size={18}/></button></div>}
    </header>
    <main className="tb-msg-list no-scrollbar" data-scroll-container="main" data-scroll-direction="vertical">
      {!searchOpen && <div className="tb-msg-summary no-scrollbar" data-scroll-container="summary" data-scroll-direction="horizontal">
        <button className="tb-msg-summary-card logistics" {...bindTap('messages.orders.open')}><strong><Truck size={16}/>{zh ? '交易物流' : 'Orders & delivery'}<ChevronRight size={15}/></strong><span>{zh ? '查看订单物流' : 'Track your orders'}</span><small>{zh ? '查看售后保障' : 'After-sales support'}</small><span className="tb-msg-summary-illustration" aria-hidden="true">📦</span></button>
        {reminder && <button className="tb-msg-summary-card reminders" {...open(reminder)}><strong><Bell size={16}/>{zh ? '服务提醒' : 'Service reminders'}<ChevronRight size={15}/></strong><span>{zh ? '服务消息与通知' : 'Updates and alerts'}</span><small>{zh ? '查看最新消息' : 'View recent messages'}</small><span className="tb-msg-summary-illustration" aria-hidden="true">♬</span></button>}
      </div>}
      <div className="tb-msg-conversations">
        {visible.map((item, index) => <React.Fragment key={item.id}>
          {!query && index === 7 && <h2 className="tb-msg-older">{zh ? '两周前的消息' : 'Earlier messages'}</h2>}
          <button className="tb-msg-row" data-conversation-id={item.id} {...open(item)}>
            <ConversationAvatar conversation={item}/>
            <span className="tb-msg-row-content"><span className="tb-msg-row-heading"><span>{item.title}</span><time>{item.timeLabel}</time></span><span className="tb-msg-row-preview"><span>{item.messages.at(-1)?.text || (zh ? '暂无新消息' : 'No new messages')}</span>{item.unread > 0 && <b>{item.unread > 99 ? '…' : item.unread}</b>}</span></span>
          </button>
        </React.Fragment>)}
        {!visible.length && <p className="tb-msg-empty">{zh ? '没有找到相关消息' : 'No matching messages'}</p>}
      </div>
    </main>
    <TabBar/>
    {contactsOpen && <div className="tb-msg-overlay" onClick={() => setContactsOpen(false)}><section className="tb-msg-sheet" role="dialog" aria-modal="true" aria-label={zh ? '发起聊天' : 'Start a chat'} onClick={event => event.stopPropagation()}><header><strong>{zh ? '联系店铺' : 'Contact a shop'}</strong><button aria-label={zh ? '关闭' : 'Close'} onClick={() => setContactsOpen(false)}><X/></button></header>{conversations.filter(item => item.category === 'shop').map(item => <button className="tb-msg-contact" key={item.id} {...open(item)}><ConversationAvatar conversation={item} small/><span>{item.title}</span><ChevronRight size={18}/></button>)}{!merchant && <p className="tb-msg-empty">{zh ? '暂无店铺会话' : 'No shop conversations'}</p>}</section></div>}
  </div>;
};

export default MessagesPage;
