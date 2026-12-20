import { validImages } from '@/ui/media/images';
import { createAppStoreWithActions } from '@/os/createAppStore';
import * as TimeService from '@/os/TimeService';
import * as MediaService from '@/os/MediaService';
import * as FileSystemService from '@/os/FileSystemService';
import { newUuid } from '@/os/utils/uuid';
import { QQ_CONFIG } from './data';
import { CHANNEL_POSTS, CHANNEL_REACTIONS } from './data/channelSeed';
import { groupSeed } from './data/groupSeed';
import { nicknameLength, signatureLength, NICKNAME_LIMIT, SIGNATURE_LIMIT } from './profileLimits';
import type { QQState, Draft, ProfileEdit, Chat } from './types';
export const commentKey = (postId: string, parent: string | null = null) => `comment:${postId}:${parent || ''}`;
export const EMPTY_DRAFT: Draft = {body:'',images:[]};
const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x=>x!==id) : [...ids,id];
const validImage = (path: string) => MediaService.getMediaItem(path)?.type === 'image';
const clear = (drafts: Record<string,Draft>, key: string) => { const next={...drafts}; delete next[key]; return next; };
interface Actions {
 reactToChannel: (postId:string,reaction:number) => boolean;
 commentOnChannel: (postId:string,body:string) => boolean;
 removeGroupMember: (chatId:string,memberId:string) => boolean;
 leaveGroup: (chatId:string,dissolve?:boolean) => boolean;
 resolveFriendRequest: (requestId:string,accept:boolean) => boolean;
 ensureGroupChats: () => void;
 createGroup: (memberIds:string[],name?:string) => string|null;
 updateGroup: (chatId:string,patch:Partial<Pick<Chat,'name'|'announcement'|'myNickname'|'muted'|'pinned'>>) => boolean;
 inviteToGroup: (chatId:string,memberIds:string[]) => boolean;
 setImageDraft: (key:string, images:string[]) => boolean;
 sendMessage: (chatId:string, imagesOnly?:boolean) => string|null;
 sendFile: (chatId:string, path:string) => string|null;
 updateDraft: (key:string, patch: Partial<Draft>) => void;
 selectImage: (key:string, path:string) => void;
 publish: () => string | null;
 comment: (postId:string,parentCommentId?:string|null) => string|null;
 report: (postId:string,reason:string) => boolean;
 updateProfile: (field:ProfileEdit['field'],value:string) => boolean;
 toggleLike: (postId:string) => void;
 repost: (postId:string,sync:boolean) => string|null;
}
export const useQQStore = createAppStoreWithActions<QQState,Actions>('qq',QQ_CONFIG,(set,get)=>({
 reactToChannel:(postId,reaction)=>{
  if(!CHANNEL_POSTS.some(p=>p.id===postId)||!Number.isInteger(reaction)||reaction<0||reaction>=CHANNEL_REACTIONS.length)return false;
  set(s=>({channelReactions:{...s.channelReactions,[postId]:s.channelReactions?.[postId]===reaction?null:reaction}}));return true;
 },
 commentOnChannel:(postId,raw)=>{
  const body=raw.trim();if(!CHANNEL_POSTS.some(p=>p.id===postId)||!body||body.length>500)return false;
  const s=get(),comment={id:newUuid(),authorId:s.user.id,body,createdAt:TimeService.now()};
  set({channelComments:{...s.channelComments,[postId]:[...(s.channelComments?.[postId]||[]),comment]}});return true;
 },
 removeGroupMember:(chatId,memberId)=>{
  const s=get(),chat=s.chats[chatId];if(chat?.kind!=='group'||chat.ownerId!==s.user.id||memberId===s.user.id||!chat.memberIds.includes(s.user.id)||!chat.memberIds.includes(memberId))return false;
  const id=newUuid();set({chats:{...s.chats,[chatId]:{...chat,memberIds:chat.memberIds.filter(uid=>uid!==memberId)}},messages:{...s.messages,[id]:{id,chatId,senderId:s.user.id,kind:'system',body:`${s.people[memberId]?.nickname||memberId}已被移出群聊`,createdAt:TimeService.now()}},messageIds:[...s.messageIds,id]});return true;
 },
 leaveGroup:(chatId,dissolve=false)=>{
  const s=get(),chat=s.chats[chatId];if(chat?.kind!=='group'||!chat.memberIds.includes(s.user.id)||dissolve&&chat.ownerId!==s.user.id||!dissolve&&chat.ownerId===s.user.id&&chat.memberIds.length>1)return false;
  set({chats:{...s.chats,[chatId]:{...chat,memberIds:dissolve?[]:chat.memberIds.filter(id=>id!==s.user.id)}},drafts:clear(s.drafts,`chat:${chatId}`),imageDrafts:{...s.imageDrafts,[`chat:${chatId}`]:[]}});return true;
 },
 resolveFriendRequest:(requestId,accept)=>{
  const s=get(),request=s.friendRequests?.[requestId];if(!request||request.status!=='pending')return false;
  const person=request.person;set({friendRequests:{...s.friendRequests,[requestId]:{...request,status:accept?'accepted':'rejected'}},...(accept?{people:{...s.people,[person.id]:person},chats:{...s.chats,[person.id]:s.chats[person.id]||{id:person.id,name:person.nickname,kind:'direct',memberIds:[s.user.id,person.id]}}}:{})});return true;
 },
 ensureGroupChats:()=>{
  const s=get();if((s.groupSchemaVersion||0)>=1)return;
  const seed=groupSeed(s.user.id),hasGroup=Object.values(s.chats).some(c=>c.kind==='group'&&c.memberIds.includes(s.user.id));
  if(hasGroup){set({groupSchemaVersion:1});return;}
  // Upgrade only the old group-less default. Never discard chats, messages or drafts.
  const messages={...s.messages};const ids=[...s.messageIds];
  for(const id of seed.messageIds){const m=seed.messages[id];if(id!=='qq-seed-group-invite'&&s.messageIds.some(mid=>s.messages[mid]?.chatId===m.chatId))continue;if(!messages[id]){messages[id]=m;ids.push(id);}}
  set({people:{...QQ_CONFIG.people,...s.people},chats:{...seed.chats,...s.chats},messages,messageIds:ids,groupSchemaVersion:1});
 },
 createGroup:(memberIds,name='')=>{
  const s=get(),members=[...new Set(memberIds)].filter(id=>id!==s.user.id&&!!s.people[id]);
  if(!members.length||members.length!==new Set(memberIds.filter(id=>id!==s.user.id)).size||Array.from(name.trim()).length>60)return null;
  const id=`group-${newUuid()}`,mid=newUuid();const title=name.trim()||[s.user.nickname,...members.map(id=>s.people[id].nickname)].join('、').slice(0,60);
  const chat:Chat={id,name:title,kind:'group',memberIds:[s.user.id,...members],ownerId:s.user.id,groupNumber:String(TimeService.now()).slice(-9),announcement:'',allowMemberRename:true};
  set({chats:{...s.chats,[id]:chat},messages:{...s.messages,[mid]:{id:mid,chatId:id,senderId:s.user.id,kind:'system',body:`${s.user.nickname}创建了群聊`,createdAt:TimeService.now()}},messageIds:[...s.messageIds,mid]});return id;
 },
 updateGroup:(chatId,patch)=>{
  const s=get(),chat=s.chats[chatId];if(chat?.kind!=='group'||!chat.memberIds.includes(s.user.id))return false;
  if(patch.name!==undefined&&(!patch.name.trim()||Array.from(patch.name.trim()).length>60||chat.ownerId!==s.user.id&&!chat.allowMemberRename))return false;
  if(patch.announcement!==undefined&&(chat.ownerId!==s.user.id||Array.from(patch.announcement).length>500))return false;
  if(patch.myNickname!==undefined&&Array.from(patch.myNickname.trim()).length>30)return false;
  set({chats:{...s.chats,[chatId]:{...chat,...patch,...(patch.name!==undefined?{name:patch.name.trim()}:{}),...(patch.myNickname!==undefined?{myNickname:patch.myNickname.trim()}: {})}}});return true;
 },
 inviteToGroup:(chatId,memberIds)=>{
  const s=get(),chat=s.chats[chatId];if(chat?.kind!=='group'||!chat.memberIds.includes(s.user.id))return false;
  const added=[...new Set(memberIds)].filter(id=>!!s.people[id]&&!chat.memberIds.includes(id));if(!added.length)return false;
  const id=newUuid();set({chats:{...s.chats,[chatId]:{...chat,memberIds:[...chat.memberIds,...added]}},messages:{...s.messages,[id]:{id,chatId,senderId:s.user.id,kind:'system',body:`${s.user.nickname}邀请${added.map(uid=>s.people[uid].nickname).join('、')}加入了群聊`,createdAt:TimeService.now()}},messageIds:[...s.messageIds,id]});return true;
 },
 setImageDraft: (key,images) => { if (!key || images.length>9 || !validImages(images)) return false; set(s=>({imageDrafts:{...s.imageDrafts,[key]:[...new Set(images)]}})); return true; },

 sendMessage:(chatId,imagesOnly=false)=>{
  const s=get(),chat=s.chats[chatId],key=`chat:${chatId}`,body=imagesOnly?'':s.drafts[key]?.body.trim()||'',images=s.imageDrafts?.[key]||[];
  if(!chat||!chat.memberIds.includes(s.user.id)||(!body&&!images.length)||!validImages(images))return null;
  const replyToId=imagesOnly?undefined:s.drafts[key]?.replyToId;
  const reply=replyToId&&s.messages[replyToId]?.chatId===chatId?{replyToId}:{};
  const id=newUuid();set({messages:{...s.messages,[id]:{id,chatId,senderId:s.user.id,body,images:[...images],...reply,createdAt:TimeService.now()}},messageIds:[...s.messageIds,id],drafts:imagesOnly?s.drafts:clear(s.drafts,key),imageDrafts:{...s.imageDrafts,[key]:[]}});return id;
 },
 sendFile:(chatId,path)=>{
  const s=get(),chat=s.chats[chatId];
  if(!chat||!chat.memberIds.includes(s.user.id)||typeof path!=='string'||!path.trim())return null;
  const node=FileSystemService.getNode(path);
  if(node?.type!=='file')return null;
  const id=newUuid(),file={path:node.path,name:node.name,size:node.size,...(node.mimeType?{mimeType:node.mimeType}:{})};
  set({messages:{...s.messages,[id]:{id,chatId,senderId:s.user.id,body:'',file,createdAt:TimeService.now()}},messageIds:[...s.messageIds,id]});
  return id;
 },
 updateDraft:(key,patch)=>{if(typeof key==='string' && /^(create|comment:|repost:|report:|chat:)/.test(key))set(s=>({drafts:{...s.drafts,[key]:{...(s.drafts[key]||EMPTY_DRAFT),...patch}}}));},
 selectImage:(key,path)=>{if(!validImage(path))return;set(s=>{const d=s.drafts[key]||EMPTY_DRAFT;return {drafts:{...s.drafts,[key]:{...d,images:toggle(d.images,path).slice(0,9)}}};});},
 comment:(postId,parentCommentId=null)=>{
  const s=get(),key=commentKey(postId,parentCommentId),d=s.drafts[key]||EMPTY_DRAFT,body=d.body.trim();
  if(!s.posts[postId]||(!body&&!d.images.length)||!d.images.every(validImage)||(parentCommentId&&s.comments[parentCommentId]?.postId!==postId))return null;
  const id=newUuid();set({comments:{...s.comments,[id]:{id,postId,parentCommentId,authorId:s.user.id,body,images:[...d.images],createdAt:TimeService.now()}},commentIds:[...s.commentIds,id],drafts:clear(s.drafts,key),imageDrafts:{...s.imageDrafts,[key]:[]}});return id;
 },
 report:(postId,reason)=>{
  const s=get();if(!s.posts[postId]||reason!=='内容不实')return false;
  if(s.reportIds.some(id=>s.reports[id].postId===postId))return true;
  const id=newUuid(),key=`report:${postId}`;set({reports:{...s.reports,[id]:{id,postId,reporterId:s.user.id,reason,details:s.drafts[key]?.body.trim()||'',createdAt:TimeService.now()}},reportIds:[...s.reportIds,id],drafts:clear(s.drafts,key)});return true;
 },
 updateProfile:(field,raw)=>{
  if(!['nickname','signature','avatar'].includes(field)||typeof raw!=='string')return false;
  const value=raw.trim(),s=get();if((field!=='signature'&&!value)||(field==='avatar'&&!validImage(value))||(field==='nickname'&&nicknameLength(value)>NICKNAME_LIMIT)||(field==='signature'&&signatureLength(value)>SIGNATURE_LIMIT))return false;
  if(s.user[field]===value)return true;
  const id=newUuid();set({user:{...s.user,[field]:value},profileEdits:{...s.profileEdits,[id]:{id,field,value,createdAt:TimeService.now()}},profileEditIds:[...s.profileEditIds,id]});return true;
 },
 toggleLike:id=>{if(get().posts[id])set(s=>({likedPostIds:toggle(s.likedPostIds,id)}));},
 publish:()=>{const s=get(),d=s.drafts.create||EMPTY_DRAFT,body=d.body.trim();if((!body&&!d.images.length)||!d.images.every(validImage))return null;const id=newUuid();set({posts:{...s.posts,[id]:{id,authorId:s.user.id,body,images:[...d.images],repostOf:null,createdAt:TimeService.now()}},postIds:[...s.postIds,id],feedIds:[id,...s.feedIds],drafts:clear(s.drafts,'create')});return id;},
 repost:(postId,sync)=>{
  const s=get(),original=s.posts[postId];if(!original)return null;const key=`repost:${postId}`,body=s.drafts[key]?.body.trim()||'',id=newUuid();
  const commentId=sync&&body?newUuid():null;
  set({posts:{...s.posts,[id]:{id,authorId:s.user.id,body,images:[],repostOf:postId,createdAt:TimeService.now()}},postIds:[...s.postIds,id],feedIds:[id,...s.feedIds],drafts:clear(s.drafts,key),...(commentId?{comments:{...s.comments,[commentId]:{id:commentId,postId,authorId:s.user.id,parentCommentId:null,body,images:[],createdAt:TimeService.now()}},commentIds:[...s.commentIds,commentId]}:{})});return id;
 },
}));

if(useQQStore.persist.hasHydrated())useQQStore.getState().ensureGroupChats();
else useQQStore.persist.onFinishHydration(state=>state.ensureGroupChats());
