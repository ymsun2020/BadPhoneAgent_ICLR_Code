import { useState } from 'react';
import { useGmailGestures } from '../hooks/useGmailGestures';
import { useGmailStore } from '../state';
import { IcBack, IcSearch } from '../res/icons';
import type { Message } from '../types';

export function SearchPage() {
  const { bindTap, bindBack } = useGmailGestures();
  const messages = useGmailStore((s) => s.messages);
  // 输入框文本是本地控件状态(非导航可见性),用 useState 合规
  const [q, setQ] = useState('');

  const query = q.trim().toLowerCase();
  const results: Message[] = query
    ? messages.filter(
        (m) =>
          m.sender.toLowerCase().includes(query) ||
          m.subject.toLowerCase().includes(query) ||
          m.snippet.toLowerCase().includes(query),
      )
    : messages;

  return (
    <div className="flex flex-col h-full bg-(--app-surface) text-(--app-text)" data-status-bar-foreground="dark">
      {/* 搜索栏 */}
      <div className="flex-shrink-0 flex items-center gap-2 px-2 pt-10 pb-2 border-b border-(--app-border)">
        <button {...bindBack()} className="p-2" aria-label="back">
          <IcBack size={22} className="text-(--app-text)" />
        </button>
        <IcSearch size={18} className="text-(--app-text-muted)" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search in mail"
          className="flex-1 h-10 bg-transparent outline-none text-[16px] text-(--app-text) placeholder:text-(--app-text-muted)"
        />
      </div>

      {/* 结果 */}
      <div className="flex-1 overflow-y-auto" data-scroll-container data-scroll-direction="vertical">
        {results.length === 0 && (
          <div className="px-4 py-8 text-center text-[14px] text-(--app-text-muted)">No results</div>
        )}
        {results.map((m) => (
          <div
            key={m.id}
            {...bindTap('search.message.open', { params: { id: m.id } })}
            className="flex gap-3 px-4 py-3 active:bg-black/5"
          >
            <div
              className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white text-[16px] font-medium"
              style={{ backgroundColor: m.avatarColor }}
            >
              {m.senderInitial}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="flex-1 truncate text-[15px] text-(--app-text)">{m.sender}</span>
                <span className="flex-shrink-0 text-[12px] text-(--app-text-muted)">{m.time}</span>
              </div>
              <div className="truncate text-[14px] text-(--app-text)">{m.subject}</div>
              <div className="truncate text-[13px] text-(--app-text-muted)">{m.snippet}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
