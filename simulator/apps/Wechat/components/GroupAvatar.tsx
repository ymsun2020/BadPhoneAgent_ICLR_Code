import React from 'react';
import { useWechatStore } from '../state';
import { WechatSmartImage } from './WechatSmartImage';

export const GroupAvatar = ({ memberIds, className = '' }: { memberIds: string[]; className?: string }) => {
    const contacts = useWechatStore(s => s.contacts);
    const user = useWechatStore(s => s.user);
    // Real conversation-list tiles show up to nine members. Incomplete rows
    // are centered above the full rows (for example 2 + 3 for five members).
    const visibleIds = memberIds.slice(0, 9);
    const columns = visibleIds.length <= 1 ? 1 : visibleIds.length <= 4 ? 2 : 3;
    const rows: string[][] = [];
    const firstRowSize = visibleIds.length % columns || columns;
    for (let offset = 0; offset < visibleIds.length;) {
        const count = offset === 0 ? firstRowSize : columns;
        rows.push(visibleIds.slice(offset, offset + count));
        offset += count;
    }
    return <div className={`wechat-group-avatar ${className}`}>
        {rows.map((row, index) => <div key={index} className="wechat-group-avatar-row">
            {row.map(id => {
                const member = id === user.wxid ? user : contacts.find(c => c.wxid === id);
                return <div key={id} className="wechat-group-avatar-cell" style={{ width: `calc((100% - ${columns - 1}px) / ${columns})` }}>
                    {member?.avatar && <WechatSmartImage src={member.avatar} alt="" className="w-full h-full object-cover" />}
                </div>;
            })}
        </div>)}
    </div>;
};
