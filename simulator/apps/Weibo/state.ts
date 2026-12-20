import { validImages } from '@/ui/media/images';
import { createAppStoreWithActions } from '@/os/createAppStore';
import * as TimeService from '@/os/TimeService';
import { newUuid } from '@/os/utils/uuid';
import { BASE_COMMENTS, BASE_POSTS, BASE_USERS, EMPTY_DRAFT, WEIBO_CONFIG } from './data';
import { REPORT_REASONS } from './constants';
import type { WeiboState, WeiboActions } from './types';

const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
const withoutDraft = (drafts: WeiboState['drafts'], key: string) => {
  const next = { ...drafts }; delete next[key]; return next;
};

export const useWeiboStore = createAppStoreWithActions<WeiboState, WeiboActions>('weibo', WEIBO_CONFIG, (set, get) => ({
 setImageDraft: (key,images) => { if (!key || images.length>9 || !validImages(images)) return false; set(s=>({imageDrafts:{...s.imageDrafts,[key]:[...new Set(images)]}})); return true; },
  updateDraft: (key, patch) => {
    const state = get();
    const value = { ...(state.drafts[key] || EMPTY_DRAFT), ...patch };
    value.images = [...new Set(value.images.filter(path => path.startsWith('/sdcard/')))].slice(0, 9);
    set({ drafts: { ...state.drafts, [key]: value } });
  },
  publish: (draftKey, repostOf) => {
    const s = get(), draft = s.drafts[draftKey] || EMPTY_DRAFT;
    if (repostOf && !(s.posts[repostOf] || BASE_POSTS[repostOf])) return null;
    const body = draft.body.trim();
    if ((!body && !repostOf && !draft.images.length) || !validImages(draft.images)) return null;
    const id = newUuid();
    set({
      posts: { ...s.posts, [id]: { id, authorId: s.user.id, body, createdAt: TimeService.now(), images: [...draft.images], video: null, poster: '', repostOf: repostOf || null, likeCount: 0, commentCount: 0, repostCount: 0 } },
      user: { ...s.user, postIds: [id, ...s.user.postIds] }, drafts: withoutDraft(s.drafts, draftKey),
    });
    return id;
  },
  setCommentReply: (postId,parentId) => {
    const s=get(), target=s.comments[parentId]||BASE_COMMENTS[parentId];
    if (parentId && target?.postId!==postId) return;
    set({commentReplyTargets:{...s.commentReplyTargets,[postId]:parentId}});
  },
  toggleCommentLike: id => {
    const s=get();if(!(s.comments[id]||BASE_COMMENTS[id]))return;
    set({likedCommentIds:toggle(s.likedCommentIds||[],id)});
  },
  comment: postId => {
    const s = get(), parentCommentId=s.commentReplyTargets?.[postId]||'', key = `comment:${postId}${parentCommentId?':'+parentCommentId:''}`, draft = s.drafts[key] || EMPTY_DRAFT;
    const images=s.imageDrafts?.[key]||[];
    if (!(s.posts[postId] || BASE_POSTS[postId]) || (!draft.body.trim()&&!images.length) || !validImages(images)) return null;
    if(parentCommentId&&(s.comments[parentCommentId]||BASE_COMMENTS[parentCommentId])?.postId!==postId)return null;
    const id = newUuid(), repostId=newUuid(), createdAt=TimeService.now();
    const posts=draft.alsoRepost?{...s.posts,[repostId]:{id:repostId,authorId:s.user.id,body:draft.body.trim(),images:[...images],createdAt,video:null,poster:'',repostOf:postId,likeCount:0,commentCount:0,repostCount:0}}:s.posts;
    set({ posts, comments: { ...s.comments, [id]: { id, postId, ...(parentCommentId?{parentCommentId}:{}), authorId: s.user.id, body: draft.body.trim(), images: [...images], createdAt } }, user: { ...s.user, postIds:draft.alsoRepost?[repostId,...s.user.postIds]:s.user.postIds, commentIds: [...s.user.commentIds, id] }, drafts: withoutDraft(s.drafts, key), imageDrafts: {...s.imageDrafts,[key]:[]},commentReplyTargets:{...s.commentReplyTargets,[postId]:''} });
    return id;
  },
  sendMessage: chatId => {
    const s = get(), key = `chat:${chatId}`, body = s.drafts[key]?.body.trim()||'', images=s.imageDrafts?.[key]||[];
    const chat = s.chats[chatId];
    if (!chat || (!body&&!images.length) || !validImages(images)) return null;
    const id = newUuid();
    set({ messages: { ...s.messages, [id]: { id, chatId, senderId: s.user.id, body, images:[...images], createdAt: TimeService.now() } }, chats: { ...s.chats, [chatId]: { ...chat, messageIds: [...chat.messageIds, id] } }, drafts: withoutDraft(s.drafts, key), imageDrafts: {...s.imageDrafts,[key]:[]} });
    return id;
  },
  ensureChat: userId => {
    const s=get();
    if (userId===s.user.id || !(s.people[userId] || BASE_USERS[userId])) return null;
    const existing=Object.values(s.chats).find(chat=>chat.participantId===userId);
    if(existing)return existing.id;
    const id=newUuid();
    set({chats:{...s.chats,[id]:{id,participantId:userId,messageIds:[]}}});
    return id;
  },
  toggleLike: postId => {
    const s = get(); if (!(s.posts[postId] || BASE_POSTS[postId])) return;
    set({ user: { ...s.user, likedPostIds: toggle(s.user.likedPostIds, postId) } });
  },
  toggleSave: postId => {
    const s = get(); if (!(s.posts[postId] || BASE_POSTS[postId])) return;
    set({ user: { ...s.user, savedPostIds: toggle(s.user.savedPostIds, postId) } });
  },
  toggleFollow: userId => {
    const s = get(); if (!(BASE_USERS[userId]||s.people[userId]) || userId === s.user.id) return;
    const ids = toggle(s.user.followingUserIds, userId);
    set({ user: { ...s.user, followingUserIds: ids, following: ids.length } });
  },
  updateProfile: patch => {
    if (patch.nickname !== undefined && !patch.nickname.trim()) return;
    if (patch.avatar !== undefined && !patch.avatar.startsWith('/sdcard/') && !['city', 'park', 'coffee'].includes(patch.avatar)) return;
    set(s => ({ user: { ...s.user, ...patch, nickname: patch.nickname?.trim() ?? s.user.nickname } }));
  },
  report: (postId, reason) => {
    const s = get();
    if (!(s.posts[postId] || BASE_POSTS[postId]) || !REPORT_REASONS.some(r => r === reason)) return null;
    const existing = Object.values(s.reports).find(r => r.postId === postId);
    if (existing) return existing.id;
    const id = newUuid();
    set({ reports: { ...s.reports, [id]: { id, postId, reporterId: s.user.id, reason, createdAt: TimeService.now(), status: 'submitted' } } });
    return id;
  },
}));
