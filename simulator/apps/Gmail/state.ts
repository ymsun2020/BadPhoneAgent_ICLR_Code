import { createAppStoreWithActions } from '../../os/createAppStore';
import { formatTime } from '../../os/TimeService';
import { GMAIL_CONFIG } from './data';
import type { Contact, Message } from './types';

interface GmailState {
  account: { name: string; email: string };
  contacts: Contact[];
  messages: Message[];
  /** 当前抽屉选中的文件夹(数据状态,非对话框可见性) */
  currentFolder: string;
  /** 底部黑色提示条文案;null = 不显示(发送/存草稿后的瞬时反馈) */
  snackbar: string | null;
  /** compose 底部「Emailing a friend?」提示条是否已被关闭 */
  suggestionBannerDismissed: boolean;
}

interface GmailActions {
  setFolder: (folder: string) => void;
  toggleStar: (id: string) => void;
  setUnread: (id: string, unread: boolean) => void;
  moveTo: (id: string, category: string) => void;
  sendMessage: (to: string, subject: string, body: string) => void;
  saveDraft: (to: string, subject: string, body: string) => void;
  clearSnackbar: () => void;
  dismissSuggestionBanner: () => void;
}

const initialState: GmailState = {
  account: GMAIL_CONFIG.account,
  contacts: GMAIL_CONFIG.contacts,
  messages: GMAIL_CONFIG.messages,
  currentFolder: 'Primary',
  snackbar: null,
  suggestionBannerDismissed: false,
};

const patch = (messages: Message[], id: string, p: Partial<Message>) =>
  messages.map((m) => (m.id === id ? { ...m, ...p } : m));

const outgoing = (
  s: GmailState,
  to: string,
  subject: string,
  body: string,
  category: 'Sent' | 'Drafts',
): Message => ({
  id: `${category.toLowerCase()}-${s.messages.length + 1}`,
  sender: s.account.name,
  senderInitial: s.account.name.charAt(0).toUpperCase(),
  avatarColor: '#C2185B',
  subject: subject || '(no subject)',
  snippet: body.slice(0, 80) || `To: ${to}`,
  body,
  time: formatTime(),
  unread: false,
  starred: false,
  important: false,
  category,
});

// localStorage key 必须 === manifest.id
export const useGmailStore = createAppStoreWithActions<GmailState, GmailActions>(
  'gmail',
  initialState,
  (set) => ({
    setFolder: (folder) => set({ currentFolder: folder }),
    toggleStar: (id) =>
      set((s) => ({ messages: s.messages.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)) })),
    setUnread: (id, unread) => set((s) => ({ messages: patch(s.messages, id, { unread }) })),
    moveTo: (id, category) => set((s) => ({ messages: patch(s.messages, id, { category }) })),
    sendMessage: (to, subject, body) =>
      set((s) => ({ messages: [outgoing(s, to, subject, body, 'Sent'), ...s.messages], snackbar: 'Message sent' })),
    saveDraft: (to, subject, body) =>
      set((s) => ({ messages: [outgoing(s, to, subject, body, 'Drafts'), ...s.messages], snackbar: 'Draft saved' })),
    clearSnackbar: () => set({ snackbar: null }),
    dismissSuggestionBanner: () => set({ suggestionBannerDismissed: true }),
  }),
);
