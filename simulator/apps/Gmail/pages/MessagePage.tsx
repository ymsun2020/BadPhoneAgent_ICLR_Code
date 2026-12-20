import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useGmailGestures } from '../hooks/useGmailGestures';
import { useGmailStore } from '../state';
import { IcBack, IcArchive, IcTrash, IcMail, IcStar, IcReply, IcForward, IcChevronDown } from '../res/icons';

export function MessagePage() {
  const { bindTap, bindBack, back } = useGmailGestures();
  const { id } = useParams();
  const messages = useGmailStore((s) => s.messages);
  const toggleStar = useGmailStore((s) => s.toggleStar);
  const setUnread = useGmailStore((s) => s.setUnread);
  const moveTo = useGmailStore((s) => s.moveTo);
  const m = messages.find((x) => x.id === id) ?? messages[0];
  const mid = m.id;

  // 打开详情即已读(与真 Gmail 一致)
  useEffect(() => {
    setUnread(mid, false);
  }, [mid, setUnread]);

  return (
    <div className="flex flex-col h-full bg-(--app-surface) text-(--app-text)" data-status-bar-foreground="dark">
      {/* 顶部操作栏:back | 归档 删除 标未读(信封+点) */}
      <div className="flex-shrink-0 flex items-center gap-1 px-2 pt-10 pb-1">
        <button {...bindBack()} className="p-2" aria-label="back">
          <IcBack size={22} className="text-(--app-text)" />
        </button>
        <div className="flex-1" />
        <button
          {...bindTap(
            { kind: 'action', id: 'message.toolbar.archive' },
            { params: { id: mid }, onTrigger: () => { moveTo(mid, 'Archived'); back(); } },
          )}
          className="p-2.5"
          aria-label="archive"
        >
          <IcArchive size={20} className="text-(--app-text)" />
        </button>
        <button
          {...bindTap(
            { kind: 'action', id: 'message.toolbar.trash' },
            { params: { id: mid }, onTrigger: () => { moveTo(mid, 'Trash'); back(); } },
          )}
          className="p-2.5"
          aria-label="trash"
        >
          <IcTrash size={20} className="text-(--app-text)" />
        </button>
        <button
          {...bindTap(
            { kind: 'action', id: 'message.toolbar.markUnread' },
            { params: { id: mid }, onTrigger: () => { setUnread(mid, true); back(); } },
          )}
          className="p-2.5 relative"
          aria-label="mark unread"
        >
          <IcMail size={20} className="text-(--app-text)" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-(--app-text) border-2 border-(--app-surface)" />
        </button>
      </div>

      {/* 正文 */}
      <div className="flex-1 overflow-y-auto px-4" data-scroll-container data-scroll-direction="vertical">
        {/* 主题 + 文件夹 chip + 星标 */}
        <div className="flex items-start gap-3 py-3">
          <h1 className="text-[24px] leading-tight font-normal text-(--app-text)">
            {m.subject}
            <span className="inline-block align-middle ml-2 px-2 py-0.5 rounded text-[12px] font-medium bg-(--app-c-chip-bg) text-(--app-text-muted)">
              {m.category === 'Primary' ? 'Inbox' : m.category}
            </span>
          </h1>
          <button
            {...bindTap(
              { kind: 'action', id: 'message.star.toggle' },
              { params: { id: mid }, onTrigger: () => toggleStar(mid) },
            )}
            className="flex-shrink-0 mt-1 ml-auto"
            aria-label="star"
          >
            <IcStar
              size={24}
              className={m.starred ? 'text-(--app-c-star)' : 'text-(--app-text-muted)'}
              fill={m.starred ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* 发件人行:头像 / 名字+时间 / to me ⌄ / 回复 */}
        <div className="flex items-center gap-3 py-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[16px] font-medium"
            style={{ backgroundColor: m.avatarColor }}
          >
            {m.senderInitial}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-medium text-[15px] text-(--app-text)">{m.sender}</span>
              <span className="text-[13px] text-(--app-text-muted)">{m.time}</span>
            </div>
            <div className="flex items-center gap-1 text-[13px] text-(--app-text-muted)">
              to me <IcChevronDown size={14} />
            </div>
          </div>
          <button {...bindTap('message.compose.reply')} className="p-2" aria-label="reply">
            <IcReply size={20} className="text-(--app-text-muted)" />
          </button>
        </div>

        <div className="py-4 text-[15px] leading-relaxed text-(--app-text) whitespace-pre-wrap">
          {m.body}
        </div>
      </div>

      {/* 底部 Reply / Forward */}
      <div className="flex-shrink-0 flex gap-3 px-4 py-3">
        <button
          {...bindTap('message.compose.reply')}
          className="flex-1 flex items-center justify-center gap-2 h-11 rounded-full border border-(--app-border)"
        >
          <IcReply size={18} className="text-(--app-text)" />
          <span className="text-[15px] text-(--app-text)">Reply</span>
        </button>
        <button
          {...bindTap('message.compose.forward')}
          className="flex-1 flex items-center justify-center gap-2 h-11 rounded-full border border-(--app-border)"
        >
          <IcForward size={18} className="text-(--app-text)" />
          <span className="text-[15px] text-(--app-text)">Forward</span>
        </button>
      </div>
    </div>
  );
}
