import { validImages } from '@/ui/media/images';
import { createAppStoreWithActions } from '@/os/createAppStore';
import * as TimeService from '@/os/TimeService';
import * as MediaService from '@/os/MediaService';
import { newUuid } from '@/os/utils/uuid';
import { KUAISHOU_CONFIG } from './data';
import type { KuaishouState, Draft, ProfileEdit } from './types';
export const REPORT_REASONS = ['涉嫌抄袭', '违法违规', '色情低俗', '暴力血腥', '诈骗信息', '虚假信息', '侮辱谩骂', '垃圾广告', '其他'];
export const commentKey = (postId: string, parent: string | null = null) => `comment:${postId}:${parent || ''}`;
export const EMPTY_DRAFT: Draft = {body:'',images:[]};
const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x=>x!==id) : [...ids,id];
const validImage = (path: string) => MediaService.getMediaItem(path)?.type === 'image';
const clear = (drafts: Record<string,Draft>, key: string) => { const next={...drafts}; delete next[key]; return next; };
interface Actions {
 reactToComment: (id:string,reaction:'like'|'dislike')=>void;
 updateDraft: (key:string, patch: Partial<Draft>) => void;
 selectImage: (key:string, path:string) => void;
 publish: () => string | null;
 comment: (postId:string,parentCommentId?:string|null) => string|null;
 report: (postId:string,reason:string) => boolean;
 updateProfile: (field:ProfileEdit['field'],value:string) => boolean;
 toggleLike: (postId:string) => void;
 sendMessage: (chatId:string) => string|null; toggleSave: (postId:string)=>void; toggleFollow: (userId:string)=>void;
}
export const useKuaishouStore = createAppStoreWithActions<KuaishouState,Actions>('kuaishou',KUAISHOU_CONFIG,(set,get)=>({
 reactToComment:(id,reaction)=>{const s=get();if(!s.comments[id])return;const next={...s.commentReactions};if(next[id]===reaction)delete next[id];else next[id]=reaction;set({commentReactions:next});},
 updateDraft:(key,patch)=>{if(typeof key==='string' && /^(create|comment:|repost:|report:|chat:)/.test(key))set(s=>({drafts:{...s.drafts,[key]:{...(s.drafts[key]||EMPTY_DRAFT),...patch}}}));},
 selectImage:(key,path)=>{if(!validImage(path))return;set(s=>{const d=s.drafts[key]||EMPTY_DRAFT;return {drafts:{...s.drafts,[key]:{...d,images:toggle(d.images,path).slice(0,9)}}};});},
 comment:(postId,parentCommentId=null)=>{
  const s=get(),key=commentKey(postId,parentCommentId),d=s.drafts[key]||EMPTY_DRAFT,body=d.body.trim();
  if(!s.posts[postId]||(!body&&!d.images.length)||!d.images.every(validImage)||(parentCommentId&&s.comments[parentCommentId]?.postId!==postId))return null;
  const id=newUuid();set({comments:{...s.comments,[id]:{id,postId,parentCommentId,authorId:s.user.id,body,images:[...d.images],createdAt:TimeService.now()}},commentIds:[...s.commentIds,id],drafts:clear(s.drafts,key)});return id;
 },
 report:(postId,reason)=>{
  const s=get();if(!s.posts[postId]||!REPORT_REASONS.includes(reason))return false;
  if(s.reportIds.some(id=>s.reports[id].postId===postId))return true;
  const id=newUuid(),key=`report:${postId}`;set({reports:{...s.reports,[id]:{id,postId,reporterId:s.user.id,reason,details:s.drafts[key]?.body.trim()||'',createdAt:TimeService.now()}},reportIds:[...s.reportIds,id],drafts:clear(s.drafts,key)});return true;
 },
 updateProfile:(field,raw)=>{
  if(!['nickname','bio','avatar'].includes(field)||typeof raw!=='string')return false;
  const value=raw.trim(),s=get();if((field!=='bio'&&!value)||(field==='avatar'&&!validImage(value))||(field==='nickname'&&value.length>20)||(field==='bio'&&value.length>200))return false;
  if(s.user[field]===value)return true;
  const id=newUuid();set({user:{...s.user,[field]:value},profileEdits:{...s.profileEdits,[id]:{id,field,value,createdAt:TimeService.now()}},profileEditIds:[...s.profileEditIds,id]});return true;
 },
 toggleLike:id=>{if(get().posts[id])set(s=>({likedPostIds:toggle(s.likedPostIds,id)}));},
 publish:()=>{const s=get(),d=s.drafts.create||EMPTY_DRAFT,body=d.body.trim(),media=d.media||'';if(d.kind==='text'?!body:d.kind==='image'?(!d.images.length||!validImages(d.images)):(MediaService.getMediaItem(media)?.type!=='video'||!MediaService.getMediaItem(media)?.size))return null;const id=newUuid();set({posts:{...s.posts,[id]:{id,authorId:s.user.id,body,images:d.kind==='image'?[...d.images]:[],media,kind:d.kind||'video',createdAt:TimeService.now(),likeCount:0,commentCount:0}},postIds:[...s.postIds,id],feedIds:[id,...s.feedIds],drafts:clear(s.drafts,'create')});return id;},
 sendMessage:chatId=>{const s=get(),chat=s.chats[chatId],key=`chat:${chatId}`,d=s.drafts[key]||EMPTY_DRAFT,body=d.body.trim();if(!chat||!chat.mutual||(!body&&!d.images.length)||!d.images.every(validImage))return null;const id=newUuid();set({messages:{...s.messages,[id]:{id,chatId,senderId:s.user.id,body,images:[...d.images],createdAt:TimeService.now()}},messageIds:[...s.messageIds,id],chats:{...s.chats,[chatId]:{...chat,messageIds:[...chat.messageIds,id]}},drafts:clear(s.drafts,key)});return id;},
 toggleSave:id=>{if(get().posts[id])set(s=>({savedPostIds:toggle(s.savedPostIds,id)}));},
 toggleFollow:id=>{if(get().people[id])set(s=>({followingIds:toggle(s.followingIds,id)}));},
}));
