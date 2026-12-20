import { isSendableImage } from '@/ui/media/images';
import { createAppStoreWithActions } from '@/os/createAppStore';
import * as TimeService from '@/os/TimeService';
import { newUuid } from '@/os/utils/uuid';
import * as MediaService from '@/os/MediaService';
import * as FileSystem from '@/os/FileSystemService';
import { MAX_CHAT_IMAGES, CHAT_IMAGE_MIME_TYPES } from './constants';
import { DOUYIN_CONFIG, BASE_VIDEOS, BASE_USERS, BASE_COMMENTS, LIVE_ROOMS } from './data';
import type { DouyinState, DouyinCreateDraft } from './types';
interface Actions {
  sendLiveGift: (roomId:string,giftId:string,quantity:number) => boolean;
  likeLive: (roomId:string) => void;
  shareLive: (roomId:string,userId:string) => boolean;
  setChatMuted: (userId:string,muted:boolean) => void;
  clearChatMessages: (userId:string) => void;
  updateCreateDraft: (draft: Partial<DouyinCreateDraft>) => void;
  publishWork: () => string | null;
  setBio: (bio: string) => boolean;
  setNickname: (name: string) => boolean;
  setAvatar: (path: string) => boolean;
  updateDraft: (key: string, body: string) => void;
  setCommentImage: (videoId: string, parentCommentId: string | null, path: string | null) => boolean;
  comment: (videoId: string, parentCommentId?: string | null) => string | null;
  sendLiveMessage: (roomId: string) => string | null;
  sendMessage: (userId: string) => string | null;
  sendImages: (userId: string, paths: string[], original?: boolean) => Promise<string[] | null>;
  toggleLike: (videoId: string) => void;
  toggleSave: (videoId: string) => void;
  toggleFollow: (userId: string) => void;
}
export const EMPTY_CREATE_DRAFT: DouyinCreateDraft = { caption: '', images: [], media: '', kind: 'image' };
export const LIVE_GIFTS=[{id:'heart',name:'小心心',nameEn:'Heart',emoji:'💗',cost:1},{id:'rose',name:'玫瑰',nameEn:'Rose',emoji:'🌹',cost:3},{id:'clap',name:'掌声',nameEn:'Applause',emoji:'👏',cost:5}];
const pendingImages = new Set<string>();
export const commentDraftKey = (videoId: string, parent: string | null = null) => `comment:${videoId}:${parent || ''}`;
const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
function clearDraft(drafts: DouyinState['drafts'], key: string) { const result = { ...drafts }; delete result[key]; return result; }
export const useDouyinStore = createAppStoreWithActions<DouyinState, Actions>('douyin', DOUYIN_CONFIG, (set, get) => ({
  sendLiveGift:(roomId,giftId,quantity)=>{
    const s=get(),gift=LIVE_GIFTS.find(g=>g.id===giftId),balance=s.liveCoins??100;
    if(!LIVE_ROOMS[roomId]||!gift||!Number.isInteger(quantity)||quantity<1||quantity>99||gift.cost*quantity>balance)return false;
    const id=newUuid(),cost=gift.cost*quantity;
    set({liveCoins:balance-cost,liveGifts:[...(s.liveGifts||[]),{id,roomId,giftId,quantity,cost,createdAt:TimeService.now()}],liveMessages:{...s.liveMessages,[id]:{id,roomId,senderId:s.user.id,body:`送出 ${gift.emoji} ${gift.name} ×${quantity}`,createdAt:TimeService.now()}},user:{...s.user,liveMessageIds:[...s.user.liveMessageIds,id]}});return true;
  },
  likeLive:roomId=>{if(LIVE_ROOMS[roomId])set(s=>({liveLikes:{...s.liveLikes,[roomId]:(s.liveLikes?.[roomId]||0)+1}}));},
  shareLive:(roomId,userId)=>{
    const s=get(),room=LIVE_ROOMS[roomId];if(!room||!BASE_USERS[userId]||userId===s.user.id)return false;
    const id=newUuid();set({messages:{...s.messages,[id]:{id,chatId:userId,senderId:s.user.id,type:'live',roomId,body:`直播分享：${room.title}`,createdAt:TimeService.now()}},user:{...s.user,messageIds:[...s.user.messageIds,id]}});return true;
  },
  setChatMuted:(userId,muted)=>{if(BASE_USERS[userId])set(s=>({chatMuted:{...s.chatMuted,[userId]:muted}}));},
  clearChatMessages:userId=>set(s=>{const messages=Object.fromEntries(Object.entries(s.messages).filter(([,m])=>m.chatId!==userId));return {messages,user:{...s.user,messageIds:s.user.messageIds.filter(id=>!!messages[id])}};}),
  updateCreateDraft: draft => set(s => ({ createDraft: { ...EMPTY_CREATE_DRAFT, ...s.createDraft, ...draft } })),
  publishWork: () => {
    const s = get(), draft = s.createDraft || EMPTY_CREATE_DRAFT;
    const images = [...new Set(draft.images)], caption = draft.caption.trim();
    if (draft.kind === 'image' ? !images.length || images.length > 9 || images.some(path => !isSendableImage(path))
      : !draft.media || MediaService.getMediaItem(draft.media)?.type !== 'video' || !MediaService.getMediaItem(draft.media)?.size) return null;
    const id = newUuid();
    set({ videos: { ...s.videos, [id]: { id, authorId: s.user.id, caption, topic: '',
      media: draft.kind === 'image' ? images[0] : draft.media, images: draft.kind === 'image' ? images : [], kind: draft.kind,
      duration: '', likeCount: 0, commentCount: 0, createdAt: TimeService.now() } }, createDraft: { ...EMPTY_CREATE_DRAFT, images: [] } });
    return id;
  },
  setBio: bio => { const value = bio.trim(); if (Array.from(value).length > 200) return false; set(s => ({ user: { ...s.user, bio: value } })); return true; },
  setNickname: name => { const value=name.trim(); if(!value || Array.from(value).length>20)return false; set(s=>({user:{...s.user,nickname:value}})); return true; },
  setAvatar: path => { if(!isSendableImage(path))return false; set(s=>({user:{...s.user,avatar:path}})); return true; },
  updateDraft: (key, body) => {
    if (!/^(comment|live|chat):/.test(key) || typeof body !== 'string') return;
    set(s => ({ drafts: { ...s.drafts, [key]: body } }));
  },
  setCommentImage: (videoId, parentCommentId, path) => {
    const s = get(), parent = parentCommentId ? s.comments[parentCommentId] || BASE_COMMENTS[parentCommentId] : null;
    if (!(BASE_VIDEOS[videoId] || s.videos?.[videoId]) || (parentCommentId && (!parent || parent.videoId !== videoId))) return false;
    if (path !== null) {
      const media = MediaService.getMediaItem(path);
      if (!media || !media.size || !CHAT_IMAGE_MIME_TYPES.includes(media.mimeType)) return false;
    }
    const key = commentDraftKey(videoId, parentCommentId), images = { ...s.commentImages };
    if (path === null) delete images[key]; else images[key] = path;
    set({ commentImages: images });
    return true;
  },
  comment: (videoId, parentCommentId = null) => {
    const s = get(), key = commentDraftKey(videoId, parentCommentId), body = s.drafts[key]?.trim() || '';
    const imagePath = s.commentImages?.[key], media = imagePath ? MediaService.getMediaItem(imagePath) : null;
    const parent = parentCommentId ? s.comments[parentCommentId] || BASE_COMMENTS[parentCommentId] : null;
    if (!(BASE_VIDEOS[videoId] || s.videos?.[videoId]) || (!body && !imagePath) || (parentCommentId && (!parent || parent.videoId !== videoId))) return null;
    if (imagePath && (!media || !media.size || !CHAT_IMAGE_MIME_TYPES.includes(media.mimeType))) return null;
    const id = newUuid();
    set({ comments: { ...s.comments, [id]: { id, videoId, parentCommentId, authorId: s.user.id, body, ...(imagePath ? { imagePath } : {}), createdAt: TimeService.now() } }, user: { ...s.user, commentIds: [...s.user.commentIds, id] }, drafts: clearDraft(s.drafts, key), commentImages: clearDraft(s.commentImages || {}, key) });
    return id;
  },
  sendLiveMessage: roomId => {
    const s = get(), key = `live:${roomId}`, body = s.drafts[key]?.trim();
    if (!LIVE_ROOMS[roomId] || !body) return null;
    const id = newUuid();
    set({ liveMessages: { ...s.liveMessages, [id]: { id, roomId, senderId: s.user.id, body, createdAt: TimeService.now() } }, user: { ...s.user, liveMessageIds: [...s.user.liveMessageIds, id] }, drafts: clearDraft(s.drafts, key) });
    return id;
  },
  sendMessage: userId => {
    const s = get(), key = `chat:${userId}`, body = s.drafts[key]?.trim();
    if (!BASE_USERS[userId] || userId === s.user.id || !body) return null;
    const id = newUuid();
    set({ messages: { ...s.messages, [id]: { id, chatId: userId, senderId: s.user.id, body, createdAt: TimeService.now() } }, user: { ...s.user, messageIds: [...s.user.messageIds, id] }, drafts: clearDraft(s.drafts, key) });
    return id;
  },
  sendImages: async (userId, paths, original = false) => {
    const startUser = get().user;
    if (!BASE_USERS[userId] || userId === startUser.id || pendingImages.has(userId)
      || !startUser.followingUserIds.includes(userId) || !startUser.followedByUserIds?.includes(userId)
      || !paths.length || paths.length > MAX_CHAT_IMAGES || new Set(paths).size !== paths.length) return null;
    const selected = [...paths];
    pendingImages.add(userId);
    let cancelled = false;
    const unsubscribe = useDouyinStore.subscribe(s => {
      if (s.user === DOUYIN_CONFIG.user || s.user.id !== startUser.id
        || !s.user.followingUserIds.includes(userId) || !s.user.followedByUserIds?.includes(userId)) cancelled = true;
    });
    try {
      await FileSystem.initFileSystem();
      const files = selected.map(path => {
        const node = FileSystem.getNode(path);
        return { path, node, metadata: JSON.stringify(node) };
      });
      for (const path of selected) {
        const item = MediaService.getMediaItem(path);
        if (!item || !CHAT_IMAGE_MIME_TYPES.includes(item.mimeType)) return null;
        const blob = await FileSystem.readFile(path);
        if (!blob?.size || !CHAT_IMAGE_MIME_TYPES.includes(blob.type)) return null;
      }
      const s = get();
      // Ordinary writes are merged; reset/relationship changes cancel this batch.
      if (cancelled || files.some(({ path, node, metadata }) => !node
        || FileSystem.getNode(path) !== node || JSON.stringify(node) !== metadata)) return null;
      const records = selected.map(imagePath => ({ id: newUuid(), chatId: userId, senderId: s.user.id,
        body: '', type: 'image' as const, imagePath, original, createdAt: TimeService.now() }));
      const ids = records.map(message => message.id);
      set({ messages: { ...s.messages, ...Object.fromEntries(records.map(message => [message.id, message])) },
        user: { ...s.user, messageIds: [...s.user.messageIds, ...ids] } });
      return ids;
    } catch {
      return null;
    } finally { unsubscribe(); pendingImages.delete(userId); }
  },
  toggleLike: videoId => { if (BASE_VIDEOS[videoId] || get().videos?.[videoId]) set(s => ({ user: { ...s.user, likedVideoIds: toggle(s.user.likedVideoIds, videoId) } })); },
  toggleSave: videoId => { if (BASE_VIDEOS[videoId] || get().videos?.[videoId]) set(s => ({ user: { ...s.user, savedVideoIds: toggle(s.user.savedVideoIds, videoId) } })); },
  toggleFollow: userId => { if (BASE_USERS[userId] && userId !== get().user.id) set(s => { const ids = toggle(s.user.followingUserIds, userId); return { user: { ...s.user, followingUserIds: ids, following: ids.length } }; }); },
}));
