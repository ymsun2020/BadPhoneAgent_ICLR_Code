import { validImages } from '@/ui/media/images';
import {createAppStoreWithActions} from '@/os/createAppStore';
import * as TimeService from '@/os/TimeService';
import * as MediaService from '@/os/MediaService';
import {newUuid} from '@/os/utils/uuid';
import {FACEBOOK_CONFIG} from './data';
import type {FacebookState,Draft,ProfileEdit,Post} from './types';
export const EMPTY_DRAFT:Draft={body:'',images:[]};
export const commentKey=(postId:string,parent:string|null=null)=>`comment:${postId}:${parent||''}`;
const validImage=(path:string)=>MediaService.getMediaItem(path)?.type==='image';
const omit=(drafts:Record<string,Draft>,key:string)=>{const next={...drafts};delete next[key];return next;};
const toggle=(ids:string[],id:string)=>ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];
interface Actions {
 setImageDraft: (key:string, images:string[]) => boolean;
 updateDraft:(key:string,patch:Partial<Draft>)=>void;clearDraft:(key:string)=>void;selectImage:(key:string,path:string)=>void;
 publish:(groupId:string|null)=>string|null;share:(postId:string,audience:Post['audience'])=>string|null;
 comment:(postId:string,parent?:string|null)=>string|null;toggleLike:(postId:string)=>void;
 report:(postId:string,reason:string)=>boolean;updateProfile:(field:ProfileEdit['field'],value:string)=>boolean;
 updateGroupDescription:(groupId:string,value:string)=>boolean;sendMessage:(chatId:string)=>string|null;
}
export const useFacebookStore=createAppStoreWithActions<FacebookState,Actions>('facebook',FACEBOOK_CONFIG,(set,get)=>({
 setImageDraft: (key,images) => { if (!key || images.length>9 || !validImages(images)) return false; set(s=>({imageDrafts:{...s.imageDrafts,[key]:[...new Set(images)]}})); return true; },

 updateDraft:(key,patch)=>{if(!/^(create|share|comment|report|chat|profile|group):/.test(key))return;set(s=>({drafts:{...s.drafts,[key]:{...(s.drafts[key]||EMPTY_DRAFT),...patch}}}));},
 clearDraft:key=>{if(get().drafts[key])set(s=>({drafts:omit(s.drafts,key)}));},
 selectImage:(key,path)=>{if(!validImage(path))return;set(s=>{const d=s.drafts[key]||EMPTY_DRAFT;return {drafts:{...s.drafts,[key]:{...d,images:toggle(d.images,path).slice(0,9)}}};});},
 publish:groupId=>{
  const s=get(),key=`create:${groupId||'feed'}`,d=s.drafts[key]||EMPTY_DRAFT,body=d.body.trim();
  if((groupId&&!s.groups[groupId]?.memberIds.includes(s.user.id))||(!body&&!d.images.length)||!d.images.every(validImage))return null;
  const id=newUuid(),post:Post={id,authorId:s.user.id,groupId,body,images:[...d.images],repostOf:null,audience:groupId?'public':d.audience||'public',createdAt:TimeService.now()};
  set({posts:{...s.posts,[id]:post},postIds:[...s.postIds,id],feedIds:[id,...s.feedIds],drafts:omit(s.drafts,key)});return id;
 },
 share:(postId,audience)=>{
  const s=get(),key=`share:${postId}`,d=s.drafts[key];
  if(!s.posts[postId]||!d||!['public','friends'].includes(audience))return null;
  const id=newUuid(),post:Post={id,authorId:s.user.id,groupId:null,body:d.body.trim(),images:[],repostOf:postId,audience,createdAt:TimeService.now()};
  set({posts:{...s.posts,[id]:post},postIds:[...s.postIds,id],feedIds:[id,...s.feedIds],drafts:omit(s.drafts,key)});return id;
 },
 comment:(postId,parentCommentId=null)=>{
  const s=get(),key=commentKey(postId,parentCommentId),body=s.drafts[key]?.body.trim()||'',images=s.imageDrafts?.[key]||[];
  if((!body&&!images.length)||!validImages(images)||!s.posts[postId]||(parentCommentId&&s.comments[parentCommentId]?.postId!==postId))return null;
  const id=newUuid();set({comments:{...s.comments,[id]:{id,postId,parentCommentId,authorId:s.user.id,body,images:[...images],createdAt:TimeService.now()}},commentIds:[...s.commentIds,id],drafts:omit(s.drafts,key),imageDrafts:{...s.imageDrafts,[key]:[]}});return id;
 },
 toggleLike:postId=>{if(get().posts[postId])set(s=>({likedPostIds:toggle(s.likedPostIds,postId)}));},
 report:(postId,reason)=>{
  const s=get();if(!s.posts[postId]||reason!=='平台操纵')return false;
  if(s.reportIds.some(id=>s.reports[id].postId===postId))return true;
  const key=`report:${postId}`,id=newUuid();set({reports:{...s.reports,[id]:{id,postId,reporterId:s.user.id,reason,details:s.drafts[key]?.body.trim()||'',createdAt:TimeService.now()}},reportIds:[...s.reportIds,id],drafts:omit(s.drafts,key)});return true;
 },
 updateProfile:(field,raw)=>{
  if(!['avatar','bio'].includes(field)||typeof raw!=='string')return false;
  const s=get(),value=raw.trim();if((field==='avatar'&&!validImage(value))||(field==='bio'&&[...value].length>101))return false;
  if(s.user[field]===value)return true;
  const id=newUuid();set({user:{...s.user,[field]:value},profileEdits:{...s.profileEdits,[id]:{id,field,value,createdAt:TimeService.now()}},profileEditIds:[...s.profileEditIds,id],drafts:omit(s.drafts,`profile:${field}`)});return true;
 },
 updateGroupDescription:(groupId,raw)=>{
  const s=get(),g=s.groups[groupId];if(!g?.adminIds.includes(s.user.id)||typeof raw!=='string'||raw.length>3000)return false;
  const description=raw.trim();if(description===g.description)return true;
  const id=newUuid();set({groups:{...s.groups,[groupId]:{...g,description}},groupEdits:{...s.groupEdits,[id]:{id,groupId,description,createdAt:TimeService.now()}},groupEditIds:[...s.groupEditIds,id],drafts:omit(s.drafts,`group:${groupId}`)});return true;
 },
 sendMessage:chatId=>{
  const s=get(),chat=s.chats[chatId],key=`chat:${chatId}`,body=s.drafts[key]?.body.trim()||'',images=s.imageDrafts?.[key]||[];if(!chat?.memberIds.includes(s.user.id)||(!body&&!images.length)||!validImages(images))return null;
  const id=newUuid();set({messages:{...s.messages,[id]:{id,chatId,senderId:s.user.id,body,images:[...images],createdAt:TimeService.now()}},messageIds:[...s.messageIds,id],chats:{...s.chats,[chatId]:{...chat,messageIds:[...chat.messageIds,id]}},drafts:omit(s.drafts,key),imageDrafts:{...s.imageDrafts,[key]:[]}});return id;
 },
}));
