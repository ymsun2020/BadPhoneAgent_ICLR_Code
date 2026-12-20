import { validImages } from '@/ui/media/images';
import { createAppStoreWithActions, memoSelector, registerStateAdapter } from '../../os/createAppStore';
import { fromTimestamp, now as timeNow } from '../../os/TimeService';
import { newUuid } from '../../os/utils/uuid';
import {
  X_CONFIG,
  currentUser,
  trends,
  defaultFollowedUserIds,
  defaultFollowerUserIds,
} from './data';
import { loadReplies, preload } from './data/loader';
import type { XUser, XPost, XConversation, XSettings } from './types';
import { getJustNowLabel } from './utils/formatTime';
import type { XRuntimePostTable } from './utils/runtimePostResolver';

// ---- Helpers ----
// 所有 id (user / post) 在 base 数据里都已规范化, case-sensitive 唯一。
// 运行时写入 (toggleFollow / toggleLike 等) 直接用上游传入的 id, 不做任何归一。
// user 没有 handle 字段, 组件显示 @xxx 时一律 `@${user.id}` 拼接。

const stripDerivedUserCounts = (user: Record<string, any>): Record<string, any> => {
  const { following: _following, followers: _followers, ...rest } = user;
  return rest;
};

// ---- Types ----

export type XMeUser = XUser & {
  postIds: string[];
  replyIds: string[];
  followedUserIds: string[];
  followerUserIds: string[];
  likedPostIds: string[];
  retweetedPostIds: string[];
  bookmarkedPostIds: string[];
};

export interface XState {
 imageDrafts?: Record<string,string[]>;
 composeDrafts?: Record<string,string>;
  // Persisted store state
  user: XMeUser;
  runtimeUsers: Record<string, XUser>;
  posts: XRuntimePostTable;
  conversations: XConversation[];
  settings: XSettings;

  // Ephemeral state (excluded from persistence via partialize)
  currentSearchQuery: string;
  pendingQuotedPostId: string | null;
}

export interface XActions {
 updateProfile: (patch: Partial<Pick<XUser, 'name'|'bio'|'location'|'website'|'avatar'|'banner'>>) => boolean;
 setComposeDraft: (key:string,body:string)=>void;
 setImageDraft: (key:string, images:string[]) => boolean;
  toggleLike: (postId: string) => void;
  toggleRetweet: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  toggleFollow: (userId: string) => void;

  updateSettings: (patch: Partial<XSettings>) => void;
  setSearchQuery: (q: string) => void;
  setPendingQuotedPostId: (id: string | null) => void;

  addPost: (content: string, image?: string, quotedPostId?: string, images?: string[]) => boolean;
  addReply: (postId: string, content: string, image?: string, images?: string[]) => boolean;
  sendMessage: (conversationId: string, content: string, image?: string) => boolean;

  /** Lazy load replies.json (huge); loader 内部 in-flight 去重。 */
  ensureRepliesLoaded: () => Promise<void>;
  _loadData: () => void;
}

// ---- Initial state ----

const initialState: XState = {
  user: {
    ...(stripDerivedUserCounts(currentUser) as XUser),
    postIds: currentUser.postIds ?? [],
    replyIds: currentUser.replyIds ?? [],
    followedUserIds: defaultFollowedUserIds,
    followerUserIds: defaultFollowerUserIds,
    likedPostIds: currentUser.likedPostIds ?? [],
    retweetedPostIds: currentUser.retweetedPostIds ?? [],
    bookmarkedPostIds: currentUser.bookmarkedPostIds ?? [],
  },
  runtimeUsers: {},
  posts: (X_CONFIG as any).posts ?? {},
  conversations: X_CONFIG.conversations ?? [],
  settings: X_CONFIG.settings,

  currentSearchQuery: '',
  pendingQuotedPostId: null,
};

// ---- Store ----

const toggleInArray = (ids: string[], id: string): string[] =>
  ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];

export const useXStore = createAppStoreWithActions<XState, XActions>(
  'x',
  initialState,
  (set, get) => ({
 updateProfile: patch => {
   const user=get().user, next={...user};
   const limits={name:50,bio:160,location:30,website:100};
   for(const field of ['name','bio','location','website','avatar','banner'] as const){
     const value=patch[field];if(value===undefined)continue;
     if(typeof value!=='string')return false;
     const trimmed=value.trim();
     if(field==='name'&&!trimmed)return false;
     if(field in limits && trimmed.length>limits[field as keyof typeof limits])return false;
     if((field==='avatar'||field==='banner')&&trimmed!==user[field]&&!validImages([trimmed]))return false;
     next[field]=trimmed;
   }
   set({user:next});return true;
 },
 setComposeDraft:(key,body)=>set(s=>({composeDrafts:{...s.composeDrafts,[key]:body}})),
 setImageDraft: (key,images) => { if (!key || images.length>4 || !validImages(images)) return false; set(s=>({imageDrafts:{...s.imageDrafts,[key]:[...new Set(images)]}})); return true; },
    toggleLike: (postId) => set((s) => ({
      user: { ...s.user, likedPostIds: toggleInArray(s.user.likedPostIds, postId) },
    })),
    toggleRetweet: (postId) => set((s) => ({
      user: { ...s.user, retweetedPostIds: toggleInArray(s.user.retweetedPostIds, postId) },
    })),
    toggleBookmark: (postId) => set((s) => ({
      user: { ...s.user, bookmarkedPostIds: toggleInArray(s.user.bookmarkedPostIds, postId) },
    })),
    toggleFollow: (userId) => set((s) => ({
      user: { ...s.user, followedUserIds: toggleInArray(s.user.followedUserIds, userId) },
    })),

    updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
    setSearchQuery: (q) => set({ currentSearchQuery: q }),
    setPendingQuotedPostId: (id) => set({ pendingQuotedPostId: id }),

    addPost: (content, image, quotedPostId, images) => {
      const photos = images ?? (image ? [image] : []);
      if (photos.length > 4 || !validImages(photos)) return false;
      image = photos[0];
      if ((!content.trim()&&!image)||(image&&!validImages([image]))) return false;
      // 调用方未传 quotedPostId 时回退到 pendingQuotedPostId, 保证"引用"入口拼出引用关系。
      const effectiveQuotedPostId = quotedPostId ?? get().pendingQuotedPostId ?? undefined;
      const createdAt = timeNow();
      const newPost: XPost = {
        id: `new_${newUuid()}`,
        authorId: currentUser.id,
        content,
        createdAt: fromTimestamp(createdAt).toISOString(),
        image,
        images: photos,
        time: getJustNowLabel(),
        stats: { comments: 0, retweets: 0, likes: 0, views: 0 },
        quotedPostId: effectiveQuotedPostId,
      };
      set((s) => ({
        posts: { ...s.posts, [newPost.id]: newPost },
        user: { ...s.user, postIds: [newPost.id, ...s.user.postIds] },
        pendingQuotedPostId: null, imageDrafts:{...s.imageDrafts,compose:[]},
      }));
      return true;
    },

    addReply: (postId, content, image, images) => {
      const photos = images ?? (image ? [image] : []);
      if (photos.length > 4 || !validImages(photos)) return false;
      image = photos[0];
      if ((!content.trim()&&!image)||(image&&!validImages([image]))) return false;
      const reply: XPost = {
        id: `reply_${newUuid()}`,
        authorId: currentUser.id,
        content,
        createdAt: fromTimestamp(timeNow()).toISOString(),
        time: getJustNowLabel(),
        stats: { comments: 0, retweets: 0, likes: 0, views: 0 },
        threadId: postId, image, images: photos,
      };
      set((s) => ({
        posts: { ...s.posts, [reply.id]: reply },
        user: { ...s.user, replyIds: [reply.id, ...s.user.replyIds] }, imageDrafts:{...s.imageDrafts,[`reply:${postId}`]:[]},
      }));
      return true;
    },

    sendMessage: (conversationId, content, image) => {
      if ((!content.trim() && !image) || (image && !validImages([image])) || !get().conversations.some(c => c.id === conversationId)) return false;
      set((s) => ({
        composeDrafts: { ...s.composeDrafts, [`chat:${conversationId}`]: '' },
        imageDrafts: { ...s.imageDrafts, [`chat:${conversationId}`]: [] },
        conversations: s.conversations.map((conv) => {
          if (conv.id !== conversationId) return conv;
          const newMessage = {
            id: `msg_${newUuid()}`,
            senderId: currentUser.id,
            receiverId: conv.participantId,
            content, image,
            time: getJustNowLabel(),
            read: true,
          };
          return { ...conv, messages: [...conv.messages, newMessage], lastMessageId: newMessage.id };
        }),
      }));
      return true;
    },

    ensureRepliesLoaded: async () => {
      await loadReplies();
    },

    _loadData: () => {
      void preload();
    },
  }),
  {
    // 显式 allowlist: 只持久化用户运行态。新增字段默认不进 localStorage,
    // 避免无意把 ephemeral / 信号位 / base cache 写盘。
    partialize: (state) => ({
      user: stripDerivedUserCounts(state.user) as XMeUser,
      runtimeUsers: state.runtimeUsers,
      posts: state.posts,
      conversations: state.conversations,
      settings: state.settings,
    }),
  },
);

export type XStore = XState & XActions;

// ---- Pure-runtime selectors (不依赖 base dataset; base-依赖 view 在 data/view.ts) ----

export const selectUser = memoSelector(
  (s: XStore) => s.user,
  (user) => ({
    ...user,
    following: user.followedUserIds.length,
    followers: user.followerUserIds.length,
  }),
);

export const selectEffectiveFollowedSet = memoSelector(
  (s: XStore) => s.user.followedUserIds,
  (ids) => new Set(ids),
);

/** Trends 是 static, 不需要 selector wrapper, 直接用 import 即可。保留为 hook-like 兼容。 */
export const selectTrends = () => trends;

// ---- State adapter for bench_env ----
// 剥离 ephemeral 字段, 让 bench 看到的 state 等同于 partialize 持久化 schema。
registerStateAdapter('x', (raw: any) => {
  const {
    currentSearchQuery: _currentSearchQuery,
    pendingQuotedPostId: _pendingQuotedPostId,
    ...runtime
  } = raw;
  return {
    ...runtime,
    user: runtime.user ? stripDerivedUserCounts(runtime.user) : runtime.user,
  };
});
