import { getLocale as getSystemLocale } from '@/os/locale';
import { validImages } from '@/ui/media/images';
import { createAppStoreWithActions, memoSelector } from '../../os/createAppStore';
import { BILIBILI_CONFIG } from './data';
import type { BilibiliUser, BilibiliSettings, BilibiliRuntimeComment, BilibiliDanmaku, BilibiliVideo, UserInfo } from './types';
import { now as simNow } from '../../os/TimeService';
import { newUuid } from '../../os/utils/uuid';
import { getVideosSync } from './data/loader';

// ---- Helpers ----

function deepSet<T extends Record<string, unknown>>(
  obj: T,
  path: string,
  value: string | boolean,
): T {
  const keys = path.split('.');
  if (keys.length === 1) return { ...obj, [keys[0]!]: value } as T;
  const [head, ...rest] = keys;
  const next =
    obj[head!] != null &&
    typeof obj[head!] === 'object' &&
    !Array.isArray(obj[head!])
      ? (obj[head!] as Record<string, unknown>)
      : {};
  return {
    ...obj,
    [head!]: deepSet(next, rest.join('.'), value),
  } as T;
}

// ---- Types ----

export interface BilibiliPost {
  id: string; authorId: string; body: string; title?: string; images?: string[];
  videoId: string | null; createdAt: number;
  likedByMe?: boolean;
  comments?: { id: string; authorId: string; body: string; createdAt: number }[];
}

interface BilibiliState {
 commentShareDrafts?: Record<string,boolean>;
 imageDrafts?: Record<string,string[]>;
  fixtureVideos: Record<string,BilibiliVideo>;
  fixtureAuthors: Record<number,UserInfo>;
  posts: Record<string, BilibiliPost>;
  reports: Record<string,{id:string; videoId:string; reporterId:string; reason:string; createdAt:number}>;
  chats: Record<string,{id:string; name:string}>;
  messages: Record<string,{id:string; chatId:string; senderId:string; body:string; images?:string[]; createdAt:number}>;
  drafts: Record<string,string>;
  user: BilibiliUser;
  activeVideoId: string | null;
  settings: BilibiliSettings;
  /** 运行时新发的评论/回复表（key = rpid，只存自己发的） */
  comments: Record<string, BilibiliRuntimeComment>;
  danmaku: BilibiliDanmaku[];
}

interface BilibiliActions {
 setCommentShare: (key:string,share:boolean)=>void;
 setImageDraft: (key:string, images:string[]) => boolean;
  updateSocialDraft: (key:string,body:string)=>void;
  publishPost: (videoId?:string)=>string|null;
  togglePostLike: (id: string) => void;
  addPostComment: (id: string, body: string) => boolean;
  deletePost: (id: string) => boolean;
  reportVideo: (videoId:string,reason:string)=>boolean;
  sendMessage: (chatId:string)=>string|null;
  // User
  updateUser: (updates: Partial<BilibiliUser>) => void;

  // Settings (persisted with user)
  setSetting: (key: string, value: string | boolean) => void;

  // Active video
  setActiveVideoId: (id: string | null) => void;

  // Follow
  toggleFollow: (id: string | number) => void;

  // Video interactions
  toggleLike: (vid: string) => void;
  toggleDislike: (vid: string) => void;
  addCoin: (vid: string, count: number, alsoLike: boolean) => { success: boolean; msg: string };
  toggleFav: (vid: string) => void;
  /** 批量设置视频在哪些收藏夹中（selectedIds 为选中的收藏夹 id 集合） */
  setFavFolders: (vid: string, selectedIds: string[]) => void;
  /** 新建收藏夹，返回新建的 folder id */
  createFavFolder: (title: string, description?: string, isPublic?: boolean) => string;
  tripleAction: (vid: string) => { success: boolean; msg: string };

  // Anime/Drama subscription
  toggleAnime: (id: string, title?: string) => void;
  toggleDrama: (id: string, title?: string) => void;

  // Search history
  addSearchHistory: (keyword: string) => void;
  clearSearchHistory: () => void;

  // Comments
  /** 发布评论（parentRpid 有值时为楼中楼回复），返回新评论 rpid */
  addComment: (bvid: string, message: string, parentRpid?: string) => string;
  toggleCommentLike: (rpid: string) => void;
  sendDanmaku: (bvid: string, text: string) => BilibiliDanmaku | null;
}

// ---- Initial state ----

const initialState: BilibiliState = {
  ...BILIBILI_CONFIG,
  activeVideoId: null,
  fixtureVideos: {},
  fixtureAuthors: {},
  settings: BILIBILI_CONFIG.settings,
  comments: {},
  danmaku: [],
};

// ---- Store ----

export const useBilibiliStore = createAppStoreWithActions<BilibiliState, BilibiliActions>(
  'bilibili',
  initialState,
  (set, get) => ({
 setCommentShare: (key,share)=>set(s=>({commentShareDrafts:{...s.commentShareDrafts,[key]:share}})),
 setImageDraft: (key,images) => { if (!key || images.length>9 || !validImages(images)) return false; set(s=>({imageDrafts:{...s.imageDrafts,[key]:[...new Set(images)]}})); return true; },
    updateSocialDraft:(key,body)=>{if(/^(post|repost:|chat:|comment:)/.test(key))set(s=>({drafts:{...s.drafts,[key]:body}}));},
    publishPost:(videoId)=>{
      const s=get(),key=videoId?`repost:${videoId}`:'post',body=s.drafts[key]?.trim()||'',images=s.imageDrafts?.[key]||[],title=videoId?'':(s.drafts['post:title']||'').trim().slice(0,20);
      if((!body&&!images.length&&!videoId)||!validImages(images)||(videoId&&!(s.fixtureVideos[videoId]||getVideosSync()?.some(v=>v.id===videoId))))return null;
      const id=newUuid(),drafts={...s.drafts};delete drafts[key];if(!videoId)delete drafts['post:title'];
      set({posts:{...s.posts,[id]:{id,authorId:String(s.user.uid),body,title,images:[...images],videoId:videoId||null,createdAt:simNow()}},drafts,imageDrafts:{...s.imageDrafts,[key]:[]}});return id;
    },
    togglePostLike: id => {
      const post = get().posts[id];
      if (post) set(s => ({ posts: { ...s.posts, [id]: { ...post, likedByMe: !post.likedByMe } } }));
    },
    addPostComment: (id, value) => {
      const s = get(), post = s.posts[id], body = value.trim();
      if (!post || !body) return false;
      const comment = { id: newUuid(), authorId: String(s.user.uid), body, createdAt: simNow() };
      set({ posts: { ...s.posts, [id]: { ...post, comments: [...(post.comments || []), comment] } } });
      return true;
    },
    deletePost: id => {
      const s = get();
      if (!s.posts[id] || s.posts[id].authorId !== String(s.user.uid)) return false;
      const posts = { ...s.posts }; delete posts[id]; set({ posts }); return true;
    },
    reportVideo:(videoId,reason)=>{
      const s=get();if(!(s.fixtureVideos[videoId]||getVideosSync()?.some(v=>v.id===videoId))||reason!=='内容质量差')return false;
      if(Object.values(s.reports).some(r=>r.videoId===videoId&&r.reporterId===String(s.user.uid)))return true;
      const id=newUuid();set({reports:{...s.reports,[id]:{id,videoId,reporterId:String(s.user.uid),reason,createdAt:simNow()}}});return true;
    },
    sendMessage:chatId=>{
      const s=get(),key=`chat:${chatId}`,body=s.drafts[key]?.trim()||'',images=s.imageDrafts?.[key]||[];if(!s.chats[chatId]||(!body&&!images.length)||!validImages(images))return null;
      const id=newUuid(),drafts={...s.drafts};delete drafts[key];
      set({messages:{...s.messages,[id]:{id,chatId,senderId:String(s.user.uid),body,images:[...images],createdAt:simNow()}},drafts,imageDrafts:{...s.imageDrafts,[key]:[]}});return id;
    },
    // ---- User ----
    updateUser: (updates) => {
      set((state) => ({
        user: { ...state.user, ...updates },
      }));
    },

    // ---- Active video ----
    setActiveVideoId: (id) => {
      set({ activeVideoId: id });
    },

    // ---- Settings ----
    setSetting: (path, value) => {
      if (path === 'language') {
        set(state => ({ settings: { ...state.settings, language: String(value), languageSystemLocale: getSystemLocale() } }));
        return;
      }
      set((state) => ({
        settings: deepSet(
          state.settings as unknown as Record<string, unknown>,
          path,
          value,
        ) as unknown as BilibiliSettings,
      }));
    },

    // ---- Follow ----
    toggleFollow: (id) => {
      const mid = String(id);
      set((state) => {
        const currentList = state.user.followingList || [];
        const isFollowing = currentList.some((u) => String(u.mid) === mid);

        let newList;

        if (isFollowing) {
          newList = currentList.filter((u) => String(u.mid) !== mid);
        } else {
          const newEntry = {
            mid,
            name: `用户${mid}`,
            face: '',
            sign: '',
          };
          newList = [...currentList, newEntry];
        }

        return {
          user: {
            ...state.user,
            followingList: newList,
            following: newList.length,
          },
        };
      });
    },


    // ---- Interactions ----

    toggleLike: (vid) => {
      set((state) => {
        const liked = (state.user.likedVideoIds || []).includes(vid);
        const disliked = (state.user.dislikedVideoIds || []).includes(vid);

        let newLiked = [...(state.user.likedVideoIds || [])];
        let newDisliked = [...(state.user.dislikedVideoIds || [])];

        if (liked) {
          newLiked = newLiked.filter((id) => id !== vid);
        } else {
          newLiked.push(vid);
          if (disliked) newDisliked = newDisliked.filter((id) => id !== vid);
        }

        return {
          user: { ...state.user, likedVideoIds: newLiked, dislikedVideoIds: newDisliked },
        };
      });
    },

    toggleDislike: (vid) => {
      set((state) => {
        const liked = (state.user.likedVideoIds || []).includes(vid);
        const disliked = (state.user.dislikedVideoIds || []).includes(vid);

        let newLiked = [...(state.user.likedVideoIds || [])];
        let newDisliked = [...(state.user.dislikedVideoIds || [])];

        if (disliked) {
          newDisliked = newDisliked.filter((id) => id !== vid);
        } else {
          newDisliked.push(vid);
          if (liked) newLiked = newLiked.filter((id) => id !== vid);
        }

        return {
          user: { ...state.user, likedVideoIds: newLiked, dislikedVideoIds: newDisliked },
        };
      });
    },

    addCoin: (vid, count, alsoLike) => {
      const state = get();
      const existing = (state.user.coinedVideoCoins || {})[vid] || 0;

      if (existing + count > 2) {
        return { success: false, msg: '投硬币失败~超过投币上限啦~' };
      }
      if (state.user.coins < count) {
        return { success: false, msg: '硬币不足' };
      }

      set((s) => {
        const coinedVideoCoins = { ...(s.user.coinedVideoCoins || {}), [vid]: existing + count };
        const alreadyLiked = (s.user.likedVideoIds || []).includes(vid);
        return {
          user: {
            ...s.user,
            coins: s.user.coins - count,
            coinedVideoCoins,
            ...(alsoLike && !alreadyLiked ? {
              likedVideoIds: [...(s.user.likedVideoIds || []), vid],
              dislikedVideoIds: (s.user.dislikedVideoIds || []).filter(id => id !== vid),
            } : {}),
          },
        };
      });
      return { success: true, msg: '' };
    },

    toggleFav: (vid) => {
      set((state) => {
        const folders = state.user.favoritesFolders || [];
        const isFavored = folders.some(f => (f.videoIds || []).includes(vid));
        const updatedFolders = isFavored
          ? folders.map(f => ({
              ...f,
              videoIds: (f.videoIds || []).filter(id => id !== vid),
            }))
          : folders.map(f =>
              f.id === 'fav_default'
                ? { ...f, videoIds: [...(f.videoIds || []), vid] }
                : f,
            );

        return {
          user: { ...state.user, favoritesFolders: updatedFolders },
        };
      });
    },

    setFavFolders: (vid, selectedIds) => {
      set((state) => {
        const updatedFolders = (state.user.favoritesFolders || []).map((folder) => {
          const shouldContain = selectedIds.includes(folder.id);
          const currentIds = folder.videoIds || [];
          const alreadyIn = currentIds.includes(vid);
          if (shouldContain && !alreadyIn) {
            return { ...folder, videoIds: [...currentIds, vid] };
          }
          if (!shouldContain && alreadyIn) {
            return { ...folder, videoIds: currentIds.filter((id) => id !== vid) };
          }
          return folder;
        });
        return { user: { ...state.user, favoritesFolders: updatedFolders } };
      });
    },

    createFavFolder: (title, description, isPublic = true) => {
      const id = `fav_${simNow().toString(36)}`;
      set((state) => ({
        user: {
          ...state.user,
          favoritesFolders: [
            { id, title, isPublic, videoIds: [], ...(description ? { description } : {}) },
            ...(state.user.favoritesFolders || []),
          ],
        },
      }));
      return id;
    },

    tripleAction: (vid) => {
      let msg = '';
      const state = get();
      const liked = (state.user.likedVideoIds || []).includes(vid);
      const coinCount = (state.user.coinedVideoCoins || {})[vid] || 0;
      const isFavored = (state.user.favoritesFolders || []).some(
        (f) => (f.videoIds || []).includes(vid),
      );

      set((s) => {
        let newLiked = [...(s.user.likedVideoIds || [])];
        const newCoinedVideoCoins = { ...(s.user.coinedVideoCoins || {}) };
        let newCoins = s.user.coins;
        let newDisliked = (s.user.dislikedVideoIds || []).filter((id) => id !== vid);

        if (!liked) {
          newLiked.push(vid);
        }
        if (coinCount < 2) {
          if (s.user.coins >= 1) {
            newCoinedVideoCoins[vid] = coinCount + 1;
            newCoins -= 1;
          } else {
            msg = '硬币不足，仅点赞收藏';
          }
        }

        const updatedFolders = !isFavored
          ? (s.user.favoritesFolders || []).map((folder) => {
              if (folder.id === 'fav_default') {
                return { ...folder, videoIds: [...(folder.videoIds || []), vid] };
              }
              return folder;
            })
          : s.user.favoritesFolders;

        return {
          user: {
            ...s.user,
            likedVideoIds: newLiked,
            dislikedVideoIds: newDisliked,
            coinedVideoCoins: newCoinedVideoCoins,
            coins: newCoins,
            favoritesFolders: updatedFolders,
          },
        };
      });

      return { success: true, msg: msg || '三连成功' };
    },

    // ---- Anime/Drama ----
    toggleAnime: (id, title) => {
      set((state) => {
        const subscribed = (state.user.subscribedAnime || []).some((a) => a.id === id);
        return {
          user: {
            ...state.user,
            subscribedAnime: subscribed
              ? (state.user.subscribedAnime || []).filter((a) => a.id !== id)
              : [...(state.user.subscribedAnime || []), { id, title }],
          },
        };
      });
    },

    toggleDrama: (id, title) => {
      set((state) => {
        const subscribed = (state.user.subscribedDramas || []).some((d) => d.id === id);
        return {
          user: {
            ...state.user,
            subscribedDramas: subscribed
              ? (state.user.subscribedDramas || []).filter((d) => d.id !== id)
              : [...(state.user.subscribedDramas || []), { id, title }],
          },
        };
      });
    },

    // ---- Search history ----
    addSearchHistory: (keyword) => {
      const trimmed = keyword.trim();
      if (!trimmed) return;
      set((state) => {
        const history = state.user.searchHistory || [];
        const newHistory = [trimmed, ...history.filter((h) => h !== trimmed)].slice(0, 10);
        return {
          user: { ...state.user, searchHistory: newHistory },
        };
      });
    },

    clearSearchHistory: () => {
      set((state) => ({
        user: { ...state.user, searchHistory: [] },
      }));
    },

    sendDanmaku: (bvid, text) => {
      const message = text.trim();
      if (!bvid.trim() || !message) return null;
      const entry: BilibiliDanmaku = {
        id: newUuid(), bvid, senderId: get().user.uid || '0',
        text: message, timestamp: simNow(),
      };
      set(state => ({ danmaku: [...state.danmaku, entry] }));
      return entry;
    },

    // ---- Comments ----
    addComment: (bvid, message, parentRpid) => {
      const key=`comment:${bvid}:${parentRpid||''}`,images=get().imageDrafts?.[key]||[];
      if ((!message.trim()&&!images.length)||!validImages(images)) return '';
      const ts = simNow();
      const rpid = `r_${newUuid()}`;
      set((state) => {
        const u = state.user;
        const comment: BilibiliRuntimeComment = {
          rpid,
          bvid,
          ...(parentRpid ? { parentRpid } : {}),
          mid: u.uid || '0',
          uname: u.name,
          avatar: u.avatar,
          level: u.level,
          vip: u.isVip,
          message, images:[...images],
          like: 0,
          ctime: Math.floor(ts / 1000),
          rcount: 0,
          location: `IP属地：${u.ipLocation || '未知'}`,
          replies: null,
        };
        const postId=newUuid();
        const posts=state.commentShareDrafts?.[key]?{...state.posts,[postId]:{id:postId,authorId:String(u.uid),body:message.trim(),images:[...images],videoId:bvid,createdAt:ts}}:state.posts;
        return { posts, comments: { ...state.comments, [rpid]: comment },commentShareDrafts:{...state.commentShareDrafts,[key]:false},imageDrafts:{...state.imageDrafts,[key]:[]},drafts:{...state.drafts,[key]:''} };
      });
      return rpid;
    },

    toggleCommentLike: (rpid) => {
      set((state) => {
        const cur = state.user.likedCommentIds || [];
        const next = cur.includes(rpid) ? cur.filter((id) => id !== rpid) : [...cur, rpid];
        return { user: { ...state.user, likedCommentIds: next } };
      });
    },
  }),
  {
    partialize: (state) => {
      const result: Record<string, any> = {};
      for (const [k, v] of Object.entries(state)) {
        if (typeof v === 'function') continue;
        if (k === 'activeVideoId') continue;
        result[k] = v;
      }
      return result as Partial<BilibiliState>;
    },
  },
);

// ---- Memoized Selectors ----

type BilibiliStore = BilibiliState & BilibiliActions;

export const selectUser = (s: BilibiliStore) => s.user;

export const selectSearchHistory = memoSelector(
  (s: BilibiliStore) => s.user.searchHistory,
  (history) => history || [],
);
