
import { ChatBackground, ChatComplaint, ChatGroupMembers } from './ChatSettings';
import React, { useEffect, useState } from 'react';
import { dimens } from '../../res/dimens';
import { useWechatStrings } from '../../hooks/useWechatStrings';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useLocale } from '../../../../os/locale';
import { IcAdd, IcNavForward } from '../../res/icons';
import { useWechatStore } from '../../state';
import { useShallow } from 'zustand/react/shallow';
import { SettingsToggle, SettingsItem } from '../settings/Shared';
import { useWechatGestures } from '../../hooks/useWechatGestures';

export const ChatInfo: React.FC = () => {
  const t = useWechatStrings();
    const { id } = useParams<{ id: string }>();
    const { chats, contacts, updateChatSettings } = useWechatStore(useShallow(s => ({
        chats: s.chats,
        contacts: s.contacts,
        updateChatSettings: s.updateChatSettings,
    })));
    const { bindTap, bindBack, back } = useWechatGestures();
    const user = useWechatStore(s => s.user);
    const renameGroup = useWechatStore(s => s.renameGroup);
    const [query, setQuery] = useSearchParams();
    const navigate = useNavigate();
    const zh = useLocale() === 'zh-Hans';
    const [name, setName] = useState('');

    const chat = chats.find(c => c.id === id);
    const contact = contacts.find(c => c.wxid === id) || (chat ? chat.user : null);
    const members = chat?.memberIds ? chat.memberIds.map(memberId => memberId === user.wxid ? user : contacts.find(c => c.wxid === memberId)).filter(Boolean) : [contact];
    useEffect(() => { setName(chat?.user.name || ''); }, [chat?.user.name, query.get('mode')]);

    const openMode=(mode:string)=>{const next=new URLSearchParams(query);next.set('mode',mode);setQuery(next);};
    if(chat?.memberIds&&!chat.memberIds.includes(user.wxid))return <div className="p-10 text-center text-gray-500">{zh?'你已退出此群聊':'You have left this group'}</div>;
    if(chat&&query.get('mode')==='background')return <ChatBackground chat={chat} onClose={()=>back()}/>;
    if(chat&&query.get('mode')==='complaint')return <ChatComplaint chat={chat} onClose={()=>back()}/>;
    if(chat?.memberIds&&(query.get('mode')==='invite'||query.get('mode')==='remove'))return <ChatGroupMembers chat={chat} mode={query.get('mode') as 'invite'|'remove'} onClose={()=>back()}/>;
    if (chat?.memberIds && query.get('mode') === 'rename') return <div className="bg-app-bg h-full p-4">
        <label className="block mb-3" htmlFor="group-name">{t.group_name}</label>
        <input id="group-name" value={name} maxLength={40} className="w-full bg-white p-3 rounded"
            {...bindTap({ kind: 'action', id: 'chatInfo.name.input' }, { params: { value: name }, onTrigger: () => {} })} onChange={e => setName(e.target.value)} />
        <div className="flex justify-end gap-4 mt-4"><button {...bindBack()}>{t.common_cancel}</button>
            <button className="bg-app-primary text-white px-4 py-2 rounded disabled:opacity-30" disabled={!name.trim()}
                {...bindTap({ kind: 'action', id: 'chatInfo.name.save' }, { onTrigger: () => { if (id && name.trim()) { renameGroup(id, name); back(); } } })}>{t.common_save}</button>
        </div>
    </div>;

    if (!contact) return <div className="bg-app-bg min-h-screen pt-20 text-center text-(--app-c-tw-text-gray-400)">{t.chat_info_not_found}</div>;

    const handleToggleMuted = () => {
        if (!id) return;
        updateChatSettings(id, { isMuted: !chat?.isMuted });
    };

    const handleToggleSticky = () => {
        if (!id) return;
        updateChatSettings(id, { isSticky: !chat?.isSticky });
    };

    const handleToggleAlert = () => {
        if (!id) return;
        updateChatSettings(id, { isAlert: !chat?.isAlert });
    };

    return (
        <div className="bg-app-bg min-h-full pb-10" data-status-bar-foreground="dark">
            {/* Members Section */}
            <div className="bg-app-surface px-4 pt-4 pb-6 mb-2 grid grid-cols-5 gap-y-4">
                {members.map(member => member && <div key={member.wxid}
                    className="flex flex-col items-center gap-1 active:opacity-60 cursor-pointer"
                    {...bindTap<HTMLDivElement>('userProfile.open', { params: { id: member.wxid } })}
                >
                    <img src={member.avatar} className="w-(--app-avatar-width-52) h-(--app-item-height-52) rounded-[6px] object-cover bg-(--app-c-tw-bg-gray-100)" alt="" />
                    <span className="text-(--app-chat-time-label-text-size) text-(--app-c-tw-text-gray-400) truncate w-full text-center">{member.name}</span>
                </div>)}
                
                {chat?.memberIds&&<button aria-label={zh?'邀请群成员':'Invite members'} onClick={()=>openMode('invite')} className="flex flex-col items-center gap-1"><div className="w-[52px] h-[52px] border border-dashed border-gray-300 rounded flex items-center justify-center"><IcAdd size={26}/></div></button>}
                {chat?.ownerId===user.wxid&&<button aria-label={zh?'移出群成员':'Remove members'} onClick={()=>openMode('remove')} className="flex flex-col items-center gap-1"><div className="w-[52px] h-[52px] border border-dashed border-gray-300 rounded flex items-center justify-center text-2xl">−</div></button>}
                {!chat?.memberIds && <button aria-label={t.contacts_start_group} onClick={() => navigate(`/start-group?with=${encodeURIComponent(id || '')}`)} className="flex flex-col items-center gap-1 active:opacity-60 cursor-pointer">
                    <div className="w-(--app-avatar-width-52) h-(--app-item-height-52) rounded-[6px] border-[1px] border-dashed border-(--app-c-tw-border-gray-300) flex items-center justify-center">
                        <IcAdd size={dimens.icSizeNav} className="text-(--app-c-tw-text-gray-300)" strokeWidth={1} />
                    </div>
                    <div className="h-(--app-chat-chat-info-height-18)"></div>
                </button>}
            </div>

            {/* Menu Sections */}
            {chat?.memberIds && id && <div className="bg-app-surface mb-2">
                <SettingsItem label={t.group_name} rightContent={<span className="text-gray-500 truncate max-w-[170px]">{chat.user.name}</span>}
                    tapProps={bindTap('chatInfo.rename.open', { params: { id } })} isLast />
            </div>}
            <div className="bg-app-surface mb-2">
                <SettingsItem
                label={t.chat_info_search_history}
                tapProps={id ? bindTap<HTMLDivElement>('chatInfo.chatSearch.open', { params: { id } }) : undefined}
              />
            </div>

            <div className="bg-app-surface mb-2">
                <SettingsToggle
                  label={t.chat_info_mute_notifications}
                  isOn={chat?.isMuted || false}
                  onToggle={handleToggleMuted}
                  actionProps={id ? bindTap<HTMLDivElement>(
                    { kind: 'action', id: 'chatInfo.item.muted.toggle' },
                    { params: { id }, onTrigger: handleToggleMuted },
                  ) : undefined}
                />
                <SettingsToggle
                  label={t.chat_info_pin_chat}
                  isOn={chat?.isSticky || false}
                  onToggle={handleToggleSticky}
                  actionProps={id ? bindTap<HTMLDivElement>(
                    { kind: 'action', id: 'chatInfo.item.sticky.toggle' },
                    { params: { id }, onTrigger: handleToggleSticky },
                  ) : undefined}
                />
                {!chat?.memberIds && <SettingsToggle
                  label={t.chat_info_alerts}
                  isOn={chat?.isAlert || false}
                  onToggle={handleToggleAlert}
                  actionProps={id ? bindTap<HTMLDivElement>(
                    { kind: 'action', id: 'chatInfo.item.alert.toggle' },
                    { params: { id }, onTrigger: handleToggleAlert },
                  ) : undefined}
                  isLast
                />}
                {chat?.memberIds && id && <SettingsToggle label={t.group_save_contacts} isOn={chat.savedToContacts !== false}
                    onToggle={() => updateChatSettings(id, { savedToContacts: chat.savedToContacts === false })}
                    actionProps={bindTap({ kind: 'action', id: 'chatInfo.saved.toggle' }, { onTrigger: () => updateChatSettings(id, { savedToContacts: chat.savedToContacts === false }) })} isLast />}
            </div>
            {chat?.memberIds && id && <div className="bg-app-surface mb-2">
                <SettingsToggle label={t.group_show_names} isOn={chat.showMemberNames !== false}
                    onToggle={() => updateChatSettings(id, { showMemberNames: chat.showMemberNames === false })}
                    actionProps={bindTap({ kind: 'action', id: 'chatInfo.names.toggle' }, { onTrigger: () => updateChatSettings(id, { showMemberNames: chat.showMemberNames === false }) })} isLast />
            </div>}

            <div className="bg-app-surface mb-2">
                <SettingsItem label={t.chat_info_set_background} onClick={() => openMode('background')} isLast />
            </div>

            <div className="bg-app-surface mb-2">
                <SettingsItem label={t.chat_info_clear_history} onClick={() => { const next = new URLSearchParams(query); next.set('mode', 'clear'); setQuery(next); }} isLast />
            </div>

            <div className="bg-app-surface mb-2">
                <SettingsItem label={t.chat_complaint} onClick={() => openMode('complaint')} isLast />
            </div>
            {chat?.memberIds?.includes(user.wxid)&&<button className="bg-app-surface text-red-500 w-full py-4 mb-2" onClick={()=>openMode('leave')}>{zh?'退出群聊':'Leave group'}</button>}
            {query.get('mode')==='leave'&&chat&&<div className="absolute inset-0 z-[200] bg-black/40 flex items-center justify-center p-8" role="dialog" aria-modal="true" aria-label={zh?'退出群聊':'Leave group'}><div className="bg-app-surface rounded-lg w-full p-5 text-center"><h2>{zh?'退出群聊':'Leave group'}</h2><p className="text-sm text-gray-500 my-5">{chat.ownerId===user.wxid?(zh?'退出后群主将转让给第一位群成员。':'Ownership will transfer to the first remaining member.'):(zh?'退出后将无法继续在此群收发消息。':'You will no longer send or receive messages in this group.')}</p><div className="flex justify-around"><button onClick={()=>back()}>{t.common_cancel}</button><button className="text-red-500" data-action="chatInfo.group.leave" onClick={()=>{if(useWechatStore.getState().manageGroup(chat.id,'leave'))navigate('/',{replace:true});}}>{zh?'退出':'Leave'}</button></div></div></div>}
            {query.get('mode') === 'clear'  && <div className="absolute inset-0 z-[200] bg-black/40 flex items-center justify-center p-8" role="dialog" aria-modal="true" aria-label={t.chat_info_clear_history}>
                <div className="bg-app-surface rounded-lg w-full p-5 text-center"><h2 className="font-medium text-[17px]">{t.chat_info_clear_history}</h2><p className="text-[14px] text-gray-500 my-5">{zh ? '清空后将无法恢复，确定清空此聊天的记录？' : 'Clear this conversation? Its messages cannot be restored.'}</p><div className="flex justify-around gap-5"><button {...bindBack()}>{t.common_cancel}</button><button className="text-red-500" data-action="chatInfo.history.clear" onClick={() => { if (id) useWechatStore.getState().clearChatHistory(id); back(); }}>{zh ? '清空' : 'Clear'}</button></div></div>
            </div>}
        </div>
    );
};
