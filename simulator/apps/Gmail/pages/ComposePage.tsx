import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGmailGestures } from '../hooks/useGmailGestures';
import { useGmailStore } from '../state';
import {
  IcClose, IcSend, IcAttach, IcMore, IcChevronDown, IcDrafts, IcTrash,
} from '../res/icons';

export function ComposePage() {
  const { bindTap, bindBack, back } = useGmailGestures();
  const account = useGmailStore((s) => s.account);
  const contacts = useGmailStore((s) => s.contacts);
  const sendMessage = useGmailStore((s) => s.sendMessage);
  const saveDraft = useGmailStore((s) => s.saveDraft);
  const bannerDismissed = useGmailStore((s) => s.suggestionBannerDismissed);
  const dismissBanner = useGmailStore((s) => s.dismissSuggestionBanner);
  const [searchParams] = useSearchParams();
  const menuOpen = searchParams.get('menu') === 'open';
  const ccOpen = searchParams.get('cc') === 'open';

  // 输入框文本/附件列表是本地表单状态(非导航可见性),useState 合规
  const [to, setTo] = useState('');
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [attachments, setAttachments] = useState<string[]>([]);

  const hasContent = Boolean(to.trim() || subject.trim() || body.trim() || attachments.length);
  const canSend = Boolean(to.trim());
  const query = to.trim().toLowerCase();
  // 输入时的联系人建议(对照 _raw/s14:选中后 email===to 自动消失)
  const suggestions = query
    ? contacts.filter(
        (c) => c.email !== to && (c.name.toLowerCase().includes(query) || c.email.toLowerCase().includes(query)),
      )
    : [];

  return (
    <div className="relative flex flex-col h-full bg-(--app-surface) text-(--app-text)" data-status-bar-foreground="dark">
      {/* 顶栏:圆形 X | 附件 发送 More(对照 _raw/s14_compose_typed) */}
      <div className="flex-shrink-0 flex items-center px-3 pt-10 pb-2">
        {/* X 有副作用(自动存草稿)且不应被键盘 handler 拦截,故用 action 而非 bindBack */}
        <button
          {...bindTap(
            { kind: 'action', id: 'compose.toolbar.close' },
            { onTrigger: () => { if (hasContent) saveDraft(to, subject, body); back(); } },
          )}
          className="w-10 h-10 rounded-full bg-(--app-c-chip-bg) flex items-center justify-center"
          aria-label="close"
        >
          <IcClose size={20} className="text-(--app-text)" />
        </button>
        <div className="flex-1" />
        <button
          {...bindTap(
            { kind: 'action', id: 'compose.toolbar.attach' },
            { onTrigger: () => setAttachments((a) => [...a, `attachment_${String(a.length + 1).padStart(2, '0')}.pdf`]) },
          )}
          className="p-2.5"
          aria-label="attach"
        >
          <IcAttach size={22} className="text-(--app-text)" />
        </button>
        {canSend ? (
          <button
            {...bindTap(
              { kind: 'action', id: 'compose.toolbar.send' },
              { onTrigger: () => { sendMessage(to, subject, body); back(); } },
            )}
            className="p-2.5"
            aria-label="send"
          >
            <IcSend size={22} className="text-(--app-text)" />
          </button>
        ) : (
          <span className="p-2.5" aria-label="send disabled">
            <IcSend size={22} className="text-(--app-border)" />
          </span>
        )}
        <button {...bindTap('compose.menu.open')} className="p-2.5" aria-label="more">
          <IcMore size={22} className="text-(--app-text)" />
        </button>
      </div>

      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* To 行 + 展开 Cc/Bcc 的 ⌄ */}
        <div className="flex items-center gap-3 px-4 h-13 border-b border-(--app-border)">
          <span className="text-[15px] text-(--app-text-muted)">To</span>
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="flex-1 bg-transparent outline-none text-[15px] text-(--app-text)"
          />
          {!ccOpen && (
            <button {...bindTap('compose.cc.open')} className="p-1" aria-label="add cc and bcc">
              <IcChevronDown size={20} className="text-(--app-text-muted)" />
            </button>
          )}
        </div>

        {/* 联系人建议下拉(对照 _raw/s14) */}
        {suggestions.length > 0 && (
          <div className="border-b border-(--app-border)">
            {suggestions.map((c) => (
              <div
                key={c.email}
                {...bindTap(
                  { kind: 'action', id: 'compose.suggestion.pick' },
                  { params: { email: c.email }, onTrigger: () => setTo(c.email) },
                )}
                className="flex items-center gap-3 px-4 py-2.5 active:bg-black/5"
              >
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[16px] font-medium"
                  style={{ backgroundColor: c.avatarColor }}
                >
                  {c.name.charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-(--app-text)">{c.name}</span>
                  <span className="block text-[13px] text-(--app-text-muted) truncate">{c.email}</span>
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Cc / Bcc(URL 驱动展开,back 收起) */}
        {ccOpen && (
          <>
            <label className="flex items-center gap-3 px-4 h-13 border-b border-(--app-border)">
              <span className="text-[15px] text-(--app-text-muted)">Cc</span>
              <input value={cc} onChange={(e) => setCc(e.target.value)} className="flex-1 bg-transparent outline-none text-[15px] text-(--app-text)" />
            </label>
            <label className="flex items-center gap-3 px-4 h-13 border-b border-(--app-border)">
              <span className="text-[15px] text-(--app-text-muted)">Bcc</span>
              <input value={bcc} onChange={(e) => setBcc(e.target.value)} className="flex-1 bg-transparent outline-none text-[15px] text-(--app-text)" />
            </label>
          </>
        )}

        {/* From 行 */}
        <div className="flex items-center gap-3 px-4 h-13 border-b border-(--app-border)">
          <span className="text-[15px] text-(--app-text-muted)">From</span>
          <span className="flex-1 text-[15px] text-(--app-text)">{account.email}</span>
        </div>

        {/* Subject 行 */}
        <label className="flex items-center gap-3 px-4 h-13 border-b border-(--app-border)">
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="flex-1 bg-transparent outline-none text-[15px] text-(--app-text) placeholder:text-(--app-text-muted)"
          />
        </label>

        {/* 附件 chips */}
        {attachments.map((name, i) => (
          <div key={name} className="flex items-center gap-3 mx-4 mt-3 px-3 py-2.5 rounded-lg border border-(--app-border)">
            <IcAttach size={18} className="text-(--app-text-muted)" />
            <span className="flex-1 text-[14px] text-(--app-text) truncate">{name}</span>
            <button
              {...bindTap(
                { kind: 'action', id: 'compose.attachment.remove' },
                { params: { index: i }, onTrigger: () => setAttachments((a) => a.filter((_, j) => j !== i)) },
              )}
              aria-label="remove attachment"
            >
              <IcClose size={18} className="text-(--app-text-muted)" />
            </button>
          </div>
        ))}

        {/* 正文 */}
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Compose email"
          className="flex-1 min-h-40 px-4 py-4 bg-transparent outline-none resize-none text-[16px] leading-relaxed text-(--app-text) placeholder:text-(--app-text-muted)"
        />
      </div>

      {/* 底部「Emailing a friend?」提示条(对照 _raw/s13,X 可关闭) */}
      {!bannerDismissed && (
        <div className="flex-shrink-0 flex items-center gap-3 px-4 py-3 bg-(--app-c-tab-bar-bg)">
          <span className="flex-1">
            <span className="block text-[14px] font-semibold text-(--app-text)">Emailing a friend?</span>
            <span className="block text-[13px] text-(--app-text-muted)">Allow suggestions from contacts</span>
          </span>
          <button
            {...bindTap({ kind: 'action', id: 'compose.banner.dismiss' }, { onTrigger: dismissBanner })}
            className="p-2"
            aria-label="dismiss"
          >
            <IcClose size={20} className="text-(--app-text)" />
          </button>
        </div>
      )}

      {/* More actions 菜单(URL 驱动;文字左图标右,Discard 红色,对照 _raw/s15_compose_menu) */}
      {menuOpen && (
        <>
          <div {...bindBack()} aria-label="close menu" className="absolute inset-0 z-40" />
          <div className="absolute top-20 right-3 z-50 w-64 py-1 rounded-2xl bg-white shadow-xl">
            <div
              {...bindTap(
                { kind: 'action', id: 'compose.menu.saveDraft' },
                { onTrigger: () => { saveDraft(to, subject, body); back(2); } },
              )}
              className="flex items-center px-5 h-13 active:bg-black/5"
            >
              <span className="flex-1 text-[16px] text-(--app-text)">Save draft</span>
              <IcDrafts size={20} className="text-(--app-text)" />
            </div>
            <div className="h-px bg-(--app-border)" />
            <div
              {...bindTap(
                { kind: 'action', id: 'compose.menu.discard' },
                { onTrigger: () => back(2) },
              )}
              className="flex items-center px-5 h-13 active:bg-black/5"
            >
              <span className="flex-1 text-[16px] text-(--app-c-drawer-active-text)">Discard</span>
              <IcTrash size={20} className="text-(--app-c-drawer-active-text)" />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
