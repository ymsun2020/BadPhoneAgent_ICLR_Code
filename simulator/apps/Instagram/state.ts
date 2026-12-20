import { isSendableImage, validImages } from '@/ui/media/images';
import { createAppStoreWithActions } from '@/os/createAppStore';
import * as TimeService from '@/os/TimeService';
import * as MediaService from '@/os/MediaService';
import { newUuid } from '@/os/utils/uuid';
import { INSTAGRAM_CONFIG, PEOPLE } from './data';
import type { InstagramState } from './types';
interface Actions {
 setImageDraft: (key:string, images:string[]) => boolean;
 updateDraft: (key: string, body: string) => void;
 selectPhoto: (path: string) => void;
 setPostPhotos: (paths: string[]) => boolean;
 updateCaption: (caption: string) => void;
 publish: () => string | null;
 comment: (postId: string, parentCommentId?: string | null) => string | null;
 sendMessage: (chatId: string) => string | null;
 updateProfile: (field: 'name' | 'bio' | 'avatar', value: string) => boolean;
 toggleLike: (postId: string) => void;
 toggleSave: (postId: string) => void;
 toggleFollow: (userId: string) => void;
}
export const commentKey = (postId: string, parent: string | null = null) => `comment:${postId}:${parent || ''}`;
const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
function clear(drafts: Record<string, string>, key: string) { const next = {...drafts}; delete next[key]; return next; }
const validPhoto = (path: string) => MediaService.getMediaItem(path)?.type === 'image';
export const useInstagramStore = createAppStoreWithActions<InstagramState, Actions>('instagram', INSTAGRAM_CONFIG, (set, get) => ({
 setImageDraft: (key,images) => { if (!key || images.length>9 || !validImages(images)) return false; set(s=>({imageDrafts:{...s.imageDrafts,[key]:[...new Set(images)]}})); return true; },

 updateDraft: (key, body) => { if (/^(comment|chat):/.test(key) && typeof body === 'string') set(s => ({drafts: {...s.drafts, [key]: body}})); },
 selectPhoto: path => { if (validPhoto(path)) set(s => ({postDraft: {...s.postDraft, images: [path]}})); },
 setPostPhotos: paths => { if(paths.length>20||!paths.every(isSendableImage))return false;set(s=>({postDraft:{...s.postDraft,images:[...new Set(paths)]}}));return true; },
 updateCaption: caption => set(s => ({postDraft: {...s.postDraft, caption}})),
 publish: () => {
  const s = get(); if (!s.postDraft.images.length || s.postDraft.images.length>20 || !s.postDraft.images.every(isSendableImage)) return null;
  const id = newUuid();
  set({posts: {...s.posts, [id]: {id, authorId: s.user.id, images: [...s.postDraft.images], caption: s.postDraft.caption.trim(), createdAt: TimeService.now()}}, user: {...s.user, postIds: [...s.user.postIds, id]}, postDraft: {images: [], caption: ''}});
  return id;
 },
 comment: (postId, parentCommentId = null) => {
  const s = get(), key = commentKey(postId, parentCommentId), body = s.drafts[key]?.trim();
  if (!s.posts[postId] || !body || (parentCommentId && s.comments[parentCommentId]?.postId !== postId)) return null;
  const id = newUuid();
  set({comments: {...s.comments, [id]: {id, postId, parentCommentId, authorId: s.user.id, body, createdAt: TimeService.now()}}, user: {...s.user, commentIds: [...s.user.commentIds, id]}, drafts: clear(s.drafts, key),imageDrafts:{...s.imageDrafts,[key]:[]}}); return id;
 },
 sendMessage: chatId => {
  const s = get(), key = `chat:${chatId}`, body = s.drafts[key]?.trim()||'', images=s.imageDrafts?.[key]||[], chat = s.chats[chatId];
  if (!chat || !chat.memberIds.includes(s.user.id) || (!body&&!images.length) || !validImages(images)) return null;
  const id = newUuid();
  set({messages: {...s.messages, [id]: {id, chatId, senderId: s.user.id, body, images:[...images], createdAt: TimeService.now()}}, chats: {...s.chats, [chatId]: {...chat, messageIds: [...chat.messageIds, id]}}, user: {...s.user, messageIds: [...s.user.messageIds, id]}, drafts: clear(s.drafts, key),imageDrafts:{...s.imageDrafts,[key]:[]}}); return id;
 },
 updateProfile: (field, raw) => {
  if (!['name','bio','avatar'].includes(field) || typeof raw !== 'string') return false;
  const value = raw.trim(); if ((field !== 'bio' && !value) || (field === 'avatar' && !validPhoto(value)) || (field === 'name' && value.length > 64) || (field === 'bio' && value.length > 150)) return false;
  const s = get(), id = newUuid();
  set({user: {...s.user, [field]: value}, profileEdits: {...s.profileEdits, [id]: {id, field, value, createdAt: TimeService.now()}}, profileEditIds: [...s.profileEditIds, id]}); return true;
 },
 toggleLike: id => { if (get().posts[id]) set(s => ({user: {...s.user, likedPostIds: toggle(s.user.likedPostIds,id)}})); },
 toggleSave: id => { if (get().posts[id]) set(s => ({user: {...s.user, savedPostIds: toggle(s.user.savedPostIds,id)}})); },
 toggleFollow: id => { if (PEOPLE[id]) set(s => ({user: {...s.user, followingUserIds: toggle(s.user.followingUserIds,id)}})); },
}));
