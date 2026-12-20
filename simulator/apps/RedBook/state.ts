import { getLocale as getSystemLocale } from '@/os/locale';
import { createAppStoreWithActions } from '../../os/createAppStore';
import { REDBOOK_CONFIG } from './data';
import { getBaseDataset } from './data/loader';
import * as TimeService from '../../os/TimeService';
import * as MediaService from '../../os/MediaService';
import { newUuid } from '../../os/utils/uuid';
import {
  getRedBookFollowingIds,
  resolveRedBookRuntimeUser,
  type RedBookRuntimeComment,
  type RedBookRuntimeCommentTable,
  type RedBookRuntimeNoteTable,
  type RedBookRuntimeUserTable,
} from './utils/runtimeResolvers';

import type {
  RedBookMediaDraft,
  ChatConversation,
  ChatMessage,
  Comment,
  HotSearchItem,
  Note,
  Notification,
  RedBookTempState,
  RedBookPublishDraft,
  RedBookReport,
  RedBookReportReason,
  RedBookSettings,
  RedBookStorage,
  User,
} from './types';

export type {
  ChatConversation,
  ChatMessage,
  Notification,
  RedBookTempState,
  RedBookPublishDraft,
  RedBookSettings,
  RedBookStorage,
};

// ── State interface ─────────────────────────────────────────────────

export interface RedBookStoreState {
  blockedUserIds?: string[];
  chatPreferences?: Record<string,{pinned?:boolean;muted?:boolean}>;
  user: User;
  notes: RedBookRuntimeNoteTable;
  comments: RedBookRuntimeCommentTable;
  users: RedBookRuntimeUserTable;
  chats: ChatConversation[];
  notifications: Notification[];
  history: string[];
  searchHistory: string[];
  hotSearch: HotSearchItem[];
  guessYouLike: string[];
  settings: RedBookSettings;
  storage: RedBookStorage;
  reports: RedBookReport[];
  _temp: RedBookTempState;
  publishDraft: RedBookPublishDraft;
  imagePostDraft: RedBookPublishDraft;
  mediaDrafts: Record<string, RedBookMediaDraft>;
}

// ── Actions interface ───────────────────────────────────────────────

export interface RedBookActions {
  setUserBlocked: (id:string,blocked:boolean)=>void;
  updateChatPreferences: (id:string,updates:{pinned?:boolean;muted?:boolean})=>void;
  updateImagePostDraft: (updates: Partial<RedBookPublishDraft>) => void;
  updateMediaDraft: (key: string, updates: Partial<RedBookMediaDraft>) => void;
  sendImages: (chatId: string, paths: string[], original?: boolean) => boolean;
  updateHomeState: (updates: Partial<RedBookStoreState['_temp']>) => void;
  updatePublishDraft: (updates: Partial<RedBookStoreState['publishDraft']>) => void;
  resetPublishDraft: () => void;
  toggleLike: (noteId: string) => void;
  toggleCollect: (noteId: string) => void;
  addComment: (noteId: string, content: string, replyToCommentId?: string, images?: string[]) => string | null;
  reportNote: (noteId: string, reason: RedBookReportReason) => void;
  toggleCommentLike: (noteId: string, commentId: string) => void;
  followUser: (userId: string) => void;
  addNote: (note: Pick<Note, 'title' | 'content' | 'images'>) => string | null;
  sendMessage: (toUserId: string, content: string) => boolean;
  logout: () => void;
  updateUser: (updates: RedBookUserUpdates) => void;
  markNotificationsAsRead: (type?: Notification['type']) => void;
  addToHistory: (noteId: string) => void;
  clearHistory: () => void;
  addSearchHistory: (keyword: string) => void;
  removeSearchHistory: (keyword: string) => void;
  clearSearchHistory: () => void;
  clearCache: () => void;
  updateSettings: (category: keyof RedBookSettings, updates: Partial<RedBookSettings[keyof RedBookSettings]> | string | null) => void;
}

type RedBookUserUpdates = Omit<Partial<User>, 'following' | 'followers'>;

const sanitizeUserUpdates = (updates: RedBookUserUpdates): RedBookUserUpdates => {
  const {
    following: _following,
    followers: _followers,
    ...safeUpdates
  } = updates as any;
  return safeUpdates;
};

const baseUsersById = (): Record<string, User> => getBaseDataset()?.usersById ?? {};

// ── Initial state ───────────────────────────────────────────────────

const initialState: RedBookStoreState = {
  user: { ...REDBOOK_CONFIG.user },
  notes: { ...REDBOOK_CONFIG.notes },
  comments: { ...REDBOOK_CONFIG.comments },
  users: { ...REDBOOK_CONFIG.users },
  chats: [...REDBOOK_CONFIG.chats],
  notifications: [...REDBOOK_CONFIG.notifications],
  history: [...REDBOOK_CONFIG.history],
  searchHistory: [...REDBOOK_CONFIG.searchHistory],
  hotSearch: [...REDBOOK_CONFIG.hotSearch],
  guessYouLike: [...REDBOOK_CONFIG.guessYouLike],
  settings: { ...REDBOOK_CONFIG.settings },
  storage: { ...REDBOOK_CONFIG.storage },
  // 举报记录直接在 TS 里初始化为空——没有"预置举报"这种 base data。
  // 顶层普通字段，默认 partialize 自动持久化，bench 可用 list_added("reports") 判次数/理由。
  reports: [],
  // `_temp` 直接在 TS 里初始化，不进 defaults.json——
  // 它是 ephemeral 运行时导航状态，不属于"可替换 base data"。
  _temp: { activeCategory: 'recommend', citySubTab: 'recommend' },
  publishDraft: { ...REDBOOK_CONFIG.publishDraft },
  imagePostDraft: { text: '', title: '', templateId: '', images: [] },
  mediaDrafts: {},
};

export const EMPTY_MEDIA_DRAFT: RedBookMediaDraft = {content: '', images: []};
export const commentDraftKey = (noteId: string, replyTo = '') => `comment:${noteId}:${replyTo}`;
const validImages = (paths: string[]) => paths.length <= 9 && paths.every(p => MediaService.getMediaItem(p)?.type === 'image');

// ── Store ──────────────────────────────────────────────────────────

export const useRedBookStore = createAppStoreWithActions<RedBookStoreState, RedBookActions>(
  'redbook',
  initialState,
  (set, get) => ({

    setUserBlocked:(id,blocked)=>{const s=get();if(id===s.user.id||!resolveRedBookRuntimeUser(s.users,baseUsersById(),s.user,id))return;set({blockedUserIds:blocked?[...new Set([...(s.blockedUserIds||[]),id])]:(s.blockedUserIds||[]).filter(value=>value!==id)});},
    updateChatPreferences:(id,updates)=>set(s=>({chatPreferences:{...s.chatPreferences,[id]:{...s.chatPreferences?.[id],...updates}}})),
    updateImagePostDraft: updates => set(s => ({imagePostDraft: {...s.imagePostDraft, ...updates}})),
    updateMediaDraft: (key, updates) => set(s => ({mediaDrafts: {...s.mediaDrafts, [key]: {...EMPTY_MEDIA_DRAFT, ...s.mediaDrafts[key], ...updates}}})),
    sendImages: (chatId, paths, original = false) => {
      const s = get(), existing = s.chats.find(c => c.userId === chatId);
      const target = resolveRedBookRuntimeUser(s.users, baseUsersById(), s.user, chatId);
      const chat = existing || (target ? {userId: chatId, username: target.name, avatar: target.avatar, unreadCount: 0, lastMessage: '', lastTime: 0, messages: []} as ChatConversation : undefined);
      if (s.blockedUserIds?.includes(chatId) || !chat || !paths.length || !validImages(paths) || (chat.kind === 'group' && !chat.memberIds?.includes(s.user.id))) return false;
      const messages: ChatMessage[] = paths.map(imagePath => ({id: `msg_${newUuid()}`, senderId: s.user.id, content: '', imagePath, original, type: 'image', timestamp: TimeService.now()}));
      const updated = {...chat, messages: [...chat.messages, ...messages], lastMessage: '', lastTime: messages[messages.length - 1].timestamp};
      set({chats: [updated, ...s.chats.filter(c => c.userId !== chatId)]});
      return true;
    },
    // ── Home nav state ─────────────────────────────────────────
    // 名字保留 `updateHomeState` 是为了不破坏 bench live test 的 dispatch 调用
    // （test_redbook_live.py 按 action 名调）。内部写到 `_temp` 而非历史的 `homeState`：
    //   - 不持久化（默认 partialize 排除 `_temp`）
    //   - bench 自动忽略 diff（`apps.*._temp` 在 base.py 白名单里）
    updateHomeState: (updates) => {
      set({ _temp: { ...get()._temp, ...updates } });
    },

    // ── Publish draft ──────────────────────────────────────────
    updatePublishDraft: (updates) => {
      set({ publishDraft: { ...get().publishDraft, ...updates } });
    },
    resetPublishDraft: () => {
      set({ publishDraft: { text: '', templateId: 'basic', title: '', images: [] } });
    },

    // ── Like / Collect ─────────────────────────────────────────
    toggleLike: (noteId) => {
      const s = get();
      const likedNotes = s.user.likedNotes || [];
      const wasLiked = likedNotes.includes(noteId);
      const nextLikedNotes = wasLiked ? likedNotes.filter(id => id !== noteId) : [...likedNotes, noteId];
      set({
        user: { ...s.user, likedNotes: nextLikedNotes },
      });
    },

    toggleCollect: (noteId) => {
      const s = get();
      const collectedNotes = s.user.collectedNotes || [];
      const wasCollected = collectedNotes.includes(noteId);
      const nextCollectedNotes = wasCollected ? collectedNotes.filter(id => id !== noteId) : [...collectedNotes, noteId];
      set({
        user: { ...s.user, collectedNotes: nextCollectedNotes },
      });
    },

    // ── Comments ───────────────────────────────────────────────
    addComment: (noteId, content, replyToCommentId, images = []) => {
      const s = get(), base = getBaseDataset();
      const note = Object.prototype.hasOwnProperty.call(s.notes, noteId) ? s.notes[noteId] : base?.notesById[noteId];
      const parent = replyToCommentId ? (Object.prototype.hasOwnProperty.call(s.comments, replyToCommentId) ? s.comments[replyToCommentId] : note?.commentList?.find(c => c.id === replyToCommentId)) : undefined;
      if (!note || (!content.trim() && !images.length) || !validImages(images) || (replyToCommentId && (!parent || (parent.noteId && parent.noteId !== noteId)))) return null;
      content = content.trim();
      const nowTs = TimeService.now();
      const newComment: Comment = {
        id: `c_${newUuid()}`,
        userId: s.user.id,
        username: s.user.name,
        avatar: s.user.avatar,
        content,
        time: nowTs,
        likes: 0,
        replyToId: replyToCommentId,
        images: [...images],
        location: s.user.location || '上海',
      };
      const runtimeComment: RedBookRuntimeComment = { ...newComment, noteId };
      const nextUserCommentIds = [...(s.user.commentIds || []), newComment.id];
      set({
        user: { ...s.user, commentIds: nextUserCommentIds },
        comments: { ...s.comments, [newComment.id]: runtimeComment },
        mediaDrafts: {...s.mediaDrafts, [commentDraftKey(noteId, replyToCommentId)]: {...EMPTY_MEDIA_DRAFT}},
      });
      return newComment.id;
    },

    // ── Report ─────────────────────────────────────────────────
    reportNote: (noteId, reason) => {
      const nowTs = TimeService.now();
      set({
        reports: [...get().reports, { id: `report_${newUuid()}`, noteId, reporterId: get().user.id, reason, time: nowTs }],
      });
    },

    toggleCommentLike: (noteId, commentId) => {
      const s = get();
      const likedByNote = s.user.likedCommentsByNote || {};
      const current = likedByNote[noteId] || [];
      const wasLiked = current.includes(commentId);
      const nextForNote = wasLiked ? current.filter(id => id !== commentId) : [...current, commentId];
      const nextLikedByNote = { ...likedByNote, [noteId]: nextForNote };
      set({
        user: { ...s.user, likedCommentsByNote: nextLikedByNote },
      });
    },

    // ── Follow ─────────────────────────────────────────────────
    followUser: (userId) => {
      const s = get();
      const targetUser = resolveRedBookRuntimeUser(s.users, baseUsersById(), s.user, userId);
      if (!targetUser) return;
      const followingIds = getRedBookFollowingIds(s.user);
      const isFollowing = followingIds.includes(userId);
      const nextFollowingIds = isFollowing ? followingIds.filter(id => id !== userId) : [...followingIds, userId];
      set({
        user: {
          ...s.user,
          followingIds: nextFollowingIds,
        },
      });
    },

    // ── Add note ───────────────────────────────────────────────
    addNote: (noteData) => {
      if (noteData.images.length > 9 || (!noteData.title.trim() && !noteData.content.trim() && !noteData.images.length) || noteData.images.some(p => !p.startsWith('data:image/') && MediaService.getMediaItem(p)?.type !== 'image')) return null;
      const s = get();
      const nowTs = TimeService.now();
      const newNote: Note = {
        id: `note_${newUuid()}`,
        ...noteData,
        category: '推荐',
        authorId: s.user.id,
        likes: 0,
        collections: 0,
        comments: 0,
        commentList: [],
        createdAt: nowTs,
      };
      set({
        user: {
          ...s.user,
          publishedNoteIds: [newNote.id, ...(s.user.publishedNoteIds || [])],
        },
        notes: { ...s.notes, [newNote.id]: newNote },
      });
      return newNote.id;
    },

    // ── Chat ───────────────────────────────────────────────────
    sendMessage: (toUserId, content) => {
      const s = get();
      content = content.trim();
      const existing = s.chats.find(c => c.userId === toUserId);
      if (s.blockedUserIds?.includes(toUserId) || !content || (!existing && !resolveRedBookRuntimeUser(s.users, baseUsersById(), s.user, toUserId)) || (existing?.kind === 'group' && !existing.memberIds?.includes(s.user.id))) return false;
      const chats = [...s.chats];
      const chatIndex = chats.findIndex(c => c.userId === toUserId);
      const nowTs = TimeService.now();
      const newMessage: ChatMessage = {
        id: `msg_${newUuid()}`,
        senderId: s.user.id,
        content,
        timestamp: nowTs,
        type: 'text',
      };
      if (chatIndex === -1) {
        const targetUser = resolveRedBookRuntimeUser(s.users, baseUsersById(), s.user, toUserId) || { name: 'User ' + toUserId, avatar: '' };
        chats.unshift({
          userId: toUserId,
          username: targetUser.name,
          avatar: targetUser.avatar,
          unreadCount: 0,
          lastMessage: content,
          lastTime: nowTs,
          messages: [newMessage],
        });
      } else {
        const chat = { ...chats[chatIndex] };
        chat.messages = [...chat.messages, newMessage];
        chat.lastMessage = content;
        chat.lastTime = nowTs;
        chats.splice(chatIndex, 1);
        chats.unshift(chat);
      }
      set({ chats, mediaDrafts: {...s.mediaDrafts, [`chat:${toUserId}`]: {...EMPTY_MEDIA_DRAFT}} });
      return true;
    },

    // ── Auth ───────────────────────────────────────────────────
    logout: () => {
      console.log('Logging out...');
    },

    // ── User ───────────────────────────────────────────────────
    updateUser: (updates) => {
      set({ user: { ...get().user, ...sanitizeUserUpdates(updates) } });
    },

    // ── Notifications ──────────────────────────────────────────
    markNotificationsAsRead: (type?) => {
      const s = get();
      set({
        notifications: s.notifications.map(n => {
          if (!type || n.type === type || (type === 'like_note' && (n.type === 'collect_note' || n.type === 'like_comment'))) {
            return { ...n, isRead: true };
          }
          return n;
        }),
      });
    },

    // ── History ────────────────────────────────────────────────
    addToHistory: (noteId) => {
      const s = get();
      set({ history: [noteId, ...s.history.filter(id => id !== noteId)] });
    },
    clearHistory: () => {
      set({ history: [] });
    },
    addSearchHistory: (keyword) => {
      const trimmed = keyword.trim();
      if (!trimmed) return;
      const current = get().searchHistory || [];
      set({ searchHistory: [trimmed, ...current.filter(item => item !== trimmed)] });
    },
    removeSearchHistory: (keyword) => {
      set({ searchHistory: (get().searchHistory || []).filter(item => item !== keyword) });
    },
    clearSearchHistory: () => {
      set({ searchHistory: [] });
    },
    clearCache: () => {
      set({ storage: { cacheSizeBytes: 0 } });
    },

    // ── Settings ───────────────────────────────────────────────
    updateSettings: (category, updates) => {
      const s = get();
      if (category === 'language' && (typeof updates === 'string' || updates === null)) {
        set({ settings: { ...s.settings, language: updates, languageSystemLocale: getSystemLocale() } });
        return;
      }
      if (typeof updates === 'object' && !Array.isArray(updates) && category !== 'language') {
        set({
          settings: {
            ...s.settings,
            [category]: {
              ...(s.settings[category] as object),
              ...updates,
            },
          },
        });
      }
    },
  }),
);
