import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGmailGestures } from '../hooks/useGmailGestures';
import { useGmailStore } from '../state';
import {
  IcMenu, IcCompose, IcStar, IcMail, IcMeet, IcInbox, IcAllInboxes, IcSocial,
  IcPromotions, IcUpdates, IcSnoozed, IcImportant, IcSend, IcScheduled, IcOutbox,
  IcDrafts, IcSpam, IcTrash,
} from '../res/icons';
import type { Message } from '../types';

const INBOX_CATEGORIES = ['Primary', 'Social', 'Promotions', 'Updates'];

export function inFolder(m: Message, folder: string): boolean {
  switch (folder) {
    case 'All inboxes': return INBOX_CATEGORIES.includes(m.category);
    case 'All mail': return m.category !== 'Trash' && m.category !== 'Spam';
    case 'Starred': return m.starred;
    case 'Important': return m.important;
    case 'Snoozed':
    case 'Scheduled':
    case 'Outbox': return false;
    default: return m.category === folder;
  }
}

// 抽屉结构与真机采集一致(_raw/s11_drawer):分组 + 图标 + 未读计数
const DRAWER_SECTIONS = [
  [{ label: 'All inboxes', Icon: IcAllInboxes }],
  [
    { label: 'Primary', Icon: IcInbox },
    { label: 'Social', Icon: IcSocial },
    { label: 'Promotions', Icon: IcPromotions },
    { label: 'Updates', Icon: IcUpdates },
  ],
  [
    { label: 'Starred', Icon: IcStar },
    { label: 'Snoozed', Icon: IcSnoozed },
    { label: 'Important', Icon: IcImportant },
    { label: 'Sent', Icon: IcSend },
    { label: 'Scheduled', Icon: IcScheduled },
    { label: 'Outbox', Icon: IcOutbox },
    { label: 'Drafts', Icon: IcDrafts },
    { label: 'All mail', Icon: IcMail },
    { label: 'Spam', Icon: IcSpam },
    { label: 'Trash', Icon: IcTrash },
  ],
];

export function InboxPage() {
  const { bindTap, bindBack, back } = useGmailGestures();
  const messages = useGmailStore((s) => s.messages);
  const account = useGmailStore((s) => s.account);
  const currentFolder = useGmailStore((s) => s.currentFolder);
  const setFolder = useGmailStore((s) => s.setFolder);
  const toggleStar = useGmailStore((s) => s.toggleStar);
  const snackbar = useGmailStore((s) => s.snackbar);
  const clearSnackbar = useGmailStore((s) => s.clearSnackbar);
  const [searchParams] = useSearchParams();
  const drawerOpen = searchParams.get('drawer') === 'open';

  // 发送/存草稿后的瞬时反馈条,3s 自动消失
  useEffect(() => {
    if (!snackbar) return;
    const t = window.setTimeout(clearSnackbar, 3000);
    return () => window.clearTimeout(t);
  }, [snackbar, clearSnackbar]);

  const visible = messages.filter((m) => inFolder(m, currentFolder));
  const unreadIn = (folder: string) => messages.filter((m) => inFolder(m, folder) && m.unread).length;

  return (
    <div
      className="relative flex flex-col h-full bg-(--app-bg) text-(--app-text)"
      data-status-bar-foreground="dark"
    >
      {/* 顶部搜索栏 */}
      <div className="flex-shrink-0 px-3 pt-10 pb-2">
        <div className="flex items-center h-12 rounded-full bg-(--app-c-chip-bg)">
          <button {...bindTap('inbox.drawer.open')} className="pl-4 pr-3 py-3" aria-label="menu">
            <IcMenu size={22} className="text-(--app-text)" />
          </button>
          <div {...bindTap('inbox.search.open')} className="flex-1 flex items-center gap-3 pr-2 h-full">
            <span className="flex-1 text-[16px] text-(--app-text-muted)">Search in mail</span>
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[13px] font-medium"
              style={{ backgroundColor: '#C2185B' }}
            >
              {account.name.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* 当前文件夹标签(真机小字号 + 拉宽字距) */}
      <div className="flex-shrink-0 px-4 pt-2 pb-1 text-[12px] font-medium tracking-[0.15em] text-(--app-text-muted)">
        {currentFolder}
      </div>

      {/* 邮件列表 */}
      <div className="flex-1 overflow-y-auto" data-scroll-container data-scroll-direction="vertical">
        {visible.length === 0 && (
          <div className="px-4 py-16 text-center text-[14px] text-(--app-text-muted)">
            Nothing in {currentFolder}
          </div>
        )}
        {visible.map((m: Message) => (
          <div
            key={m.id}
            {...bindTap('inbox.message.open', { params: { id: m.id } })}
            className="flex gap-4 px-4 py-2.5 active:bg-black/5"
          >
            <div
              className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-white text-[17px] font-medium"
              style={{ backgroundColor: m.avatarColor }}
            >
              {m.senderInitial}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className={`flex-1 truncate text-[16px] text-(--app-text) ${m.unread ? 'font-bold' : ''}`}>
                  {m.sender}
                </span>
                <span className={`flex-shrink-0 text-[12px] ${m.unread ? 'font-bold text-(--app-text)' : 'text-(--app-text-muted)'}`}>
                  {m.time}
                </span>
              </div>
              <div className={`truncate text-[14px] text-(--app-text) ${m.unread ? 'font-bold' : ''}`}>
                {m.subject}
              </div>
              <div className="flex items-center gap-2">
                <span className="flex-1 truncate text-[14px] text-(--app-text-muted)">{m.snippet}</span>
                <button
                  {...bindTap(
                    { kind: 'action', id: 'inbox.message.star.toggle' },
                    { params: { id: m.id }, stopPropagation: true, onTrigger: () => toggleStar(m.id) },
                  )}
                  className="flex-shrink-0 p-1 -m-1"
                  aria-label="star"
                >
                  <IcStar
                    size={20}
                    className={m.starred ? 'text-(--app-c-star)' : 'text-(--app-text-muted)'}
                    fill={m.starred ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
        <div className="h-24" />
      </div>

      {/* Compose FAB:悬浮于 tab 栏上方(绝对定位,非 fixed;M3 tonal 蓝) */}
      <button
        {...bindTap('inbox.compose.open')}
        className="absolute right-4 bottom-[76px] z-30 flex items-center gap-3 h-14 pl-4 pr-5 rounded-2xl shadow-md bg-(--app-c-fab-bg)"
      >
        <IcCompose size={22} className="text-(--app-c-fab-text)" />
        <span className="text-[15px] font-medium text-(--app-c-fab-text)">Compose</span>
      </button>

      {/* 底部 tab 栏:仅图标无文字,选中项有椭圆 pill(对照 _raw/s10_inbox) */}
      <div className="flex-shrink-0 flex h-14 bg-(--app-c-tab-bar-bg)" data-hide-on-keyboard>
        <div className="flex-1 flex items-center justify-center">
          <div className="relative flex items-center justify-center w-16 h-8 rounded-full bg-(--app-c-tab-pill-bg)">
            <IcMail size={22} strokeWidth={2.4} className="text-(--app-primary)" />
            {unreadIn('All inboxes') > 0 && (
              <span className="absolute -top-1.5 right-3 min-w-4.5 h-4.5 px-1 rounded-full bg-(--app-c-accent-red) text-white text-[11px] font-medium flex items-center justify-center border-2 border-(--app-c-tab-bar-bg)">
                {unreadIn('All inboxes')}
              </span>
            )}
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <IcMeet size={24} className="text-(--app-text-muted)" />
        </div>
      </div>

      {/* 发送/存草稿反馈条 */}
      {snackbar && (
        <div className="absolute left-4 right-4 bottom-16 z-30 px-4 py-3 rounded-lg bg-[#2D2E30] text-white text-[14px] shadow-lg">
          {snackbar}
        </div>
      )}

      {/* 导航抽屉(searchParam 驱动,back 关闭;选中项浅红底红字,对照 _raw/s11_drawer) */}
      {drawerOpen && (
        <>
          <div {...bindBack()} className="absolute inset-0 bg-black/40 z-40" />
          <div className="absolute left-0 top-0 bottom-0 w-[78%] max-w-[320px] bg-white z-50 overflow-y-auto pt-10 shadow-2xl">
            <div className="flex items-center gap-2 px-6 pt-3 pb-4">
              <IcMail size={26} strokeWidth={2.2} className="text-(--app-c-gmail-red)" />
              <span className="text-[22px] text-[#5F6368] font-medium">Gmail</span>
            </div>
            <div className="h-px bg-(--app-border)" />
            {DRAWER_SECTIONS.map((section, si) => (
              <div key={si} className="py-1">
                {si > 0 && <div className="h-px bg-(--app-border) ml-16 mb-1" />}
                {section.map(({ label, Icon }) => {
                  const active = label === currentFolder;
                  const count = unreadIn(label);
                  return (
                    <div
                      key={label}
                      {...bindTap(
                        { kind: 'action', id: 'drawer.folder.select' },
                        { params: { folder: label }, onTrigger: () => { setFolder(label); back(); } },
                      )}
                      className={`flex items-center gap-5 h-12 pl-6 pr-5 mr-3 rounded-r-full active:bg-black/5 ${
                        active ? 'bg-(--app-c-drawer-active-bg) font-medium' : ''
                      }`}
                    >
                      <Icon
                        size={20}
                        className={active ? 'text-(--app-c-drawer-active-text)' : 'text-(--app-text-muted)'}
                      />
                      <span className={`flex-1 text-[15px] ${active ? 'text-(--app-c-drawer-active-text)' : 'text-(--app-text)'}`}>
                        {label}
                      </span>
                      {count > 0 && (
                        <span className={`text-[13px] ${active ? 'text-(--app-c-drawer-active-text)' : 'text-(--app-text-muted)'}`}>
                          {count > 99 ? '99+' : count}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
