import React, { useState } from 'react';
import { useWechatStore } from '../../state';
import { useWechatGestures } from '../../hooks/useWechatGestures';
import { useWechatStrings } from '../../hooks/useWechatStrings';
import { IcSearch } from '../../res/icons';
import { GroupAvatar } from '../../components/GroupAvatar';

export const GroupsPage = () => {
    const chats = useWechatStore(s => s.chats);
    const user = useWechatStore(s => s.user);
    const { bindTap } = useWechatGestures();
    const t = useWechatStrings();
    const [query, setQuery] = useState('');
    const groups = chats.filter(chat => chat.memberIds?.includes(user.wxid) && chat.savedToContacts !== false && chat.user.name.toLowerCase().includes(query.trim().toLowerCase()));
    return <div className="min-h-full bg-white" data-status-bar-foreground="dark">
        <div className="bg-[#ededed] px-2 pb-2 pt-1">
            <label className="flex justify-center items-center gap-2 bg-white rounded-[4px] h-[34px] text-[#aaa] px-3">
                <IcSearch size={18} /><input aria-label={t.common_search} placeholder={t.common_search} value={query}
                    className="bg-transparent outline-none min-w-0 w-full text-[16px]"
                    {...bindTap({ kind: 'action', id: 'groups.search.input' }, { params: { value: query }, onTrigger: () => {} })}
                    onChange={e => setQuery(e.target.value)} />
            </label>
        </div>
        {groups.map(chat => <button key={chat.id} className="flex items-center gap-3 w-full px-4 py-2 bg-white border-b border-[#f3f3f3] text-left active:bg-gray-100"
            {...bindTap('chat.open', { params: { id: chat.id } })}>
            <GroupAvatar memberIds={chat.memberIds!} className="w-10 h-10" />
            <span className="text-[17px]">{chat.user.name}</span>
        </button>)}
        <div className="text-center text-[#888] text-[15px] py-4">{groups.length}{t.group_count_suffix}</div>
    </div>;
};
