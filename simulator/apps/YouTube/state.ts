import { validImages, isSendableImage } from '@/ui/media/images';
import { createAppStoreWithActions } from '@/os/createAppStore';
import * as TimeService from '@/os/TimeService';
import * as MediaService from '@/os/MediaService';
import { newUuid } from '@/os/utils/uuid';
import { COMMENTS, YOUTUBE_CONFIG } from './data';
import { REPORT_REASONS } from './constants';
import type { YouTubeState, UploadDraft } from './types';
export const commentKey = (videoId: string, parent = '') => `comment:${videoId}:${parent}`;
const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(x=>x!==id) : [...ids,id];
interface Actions {
 publishPost: () => string|null;
 updateUpload: (patch:Partial<UploadDraft>)=>void;
 publishVideo: (kind:'video'|'short')=>string|null;
 setImageDraft: (key:string, images:string[]) => boolean;
 updateDraft: (key: string, body: string) => void;
 comment: (videoId: string, parent?: string) => string | null;
 toggleLike: (videoId: string) => void;
 toggleDislike: (videoId: string) => void;
 toggleSave: (videoId: string) => void;
 toggleSubscribe: (channelId: string) => void;
 report: (videoId: string, reason: string) => string | null;
 updateProfile: (field: 'description' | 'avatar' | 'name', value: string) => boolean;
 recordWatch: (videoId: string) => void;
 recordSearch: (query: string) => void;
}
export const useYouTubeStore = createAppStoreWithActions<YouTubeState,Actions>('youtube',YOUTUBE_CONFIG,(set,get)=>({
 setImageDraft: (key,images) => { if (!key || images.length>(key==='post:create'?10:9) || !images.every(isSendableImage)) return false; set(s=>({imageDrafts:{...s.imageDrafts,[key]:[...new Set(images)]}})); return true; },

 updateDraft: (key,body) => {if(typeof body==='string' && /^(comment|report|post):/.test(key))set(s=>({drafts:{...s.drafts,[key]:body}}));},
 comment: (videoId,parent='') => {
  const s=get(),key=commentKey(videoId,parent),body=s.drafts[key]?.trim()||'',images=s.imageDrafts?.[key]||[],p=parent?(s.comments[parent]||COMMENTS[parent]):null;
  if(!get().videos[videoId]||(!body&&!images.length)||!validImages(images)||(parent&&(!p||p.videoId!==videoId)))return null;
  const id=newUuid(),drafts={...s.drafts};delete drafts[key];
  set({comments:{...s.comments,[id]:{id,videoId,parentCommentId:parent||null,authorId:s.user.id,body,images:[...images],createdAt:TimeService.now()}},user:{...s.user,commentIds:[...s.user.commentIds,id]},imageDrafts:{...s.imageDrafts,[key]:[]},drafts});return id;
 },
 publishPost:()=>{const s=get(),body=s.drafts['post:create']?.trim()||'',images=s.imageDrafts?.['post:create']||[];if((!body&&!images.length)||images.length>10||!images.every(isSendableImage))return null;const id=newUuid(),drafts={...s.drafts};delete drafts['post:create'];set({communityPosts:{...s.communityPosts,[id]:{id,channelId:s.user.id,body,images:[...images],createdAt:TimeService.now()}},drafts,imageDrafts:{...s.imageDrafts,['post:create']:[]}});return id;},
 updateUpload:patch=>set(s=>({uploadDraft:{path:'',title:'',description:'',visibility:'public',madeForKids:false,...s.uploadDraft,...patch}})),
 publishVideo:kind=>{const s=get(),d=s.uploadDraft,media=d&&MediaService.getMediaItem(d.path);if(!d||!media||media.type!=='video'||media.size<=0||!d.title.trim()||d.title.trim().length>100||d.description.length>5000||!['public','unlisted','private'].includes(d.visibility))return null;const id=newUuid();set({videos:{...s.videos,[id]:{id,channelId:s.user.id,title:d.title.trim(),description:d.description.trim(),media:d.path,visibility:d.visibility,madeForKids:d.madeForKids,kind:media.duration&&media.duration<=180&&media.width&&media.height&&media.height>=media.width?'short':kind,viewCount:0,likeCount:0,publishedAt:TimeService.now(),duration:media.duration||0}},uploadDraft:undefined});return id;},
 toggleLike: id => {if(get().videos[id])set(s=>({user:{...s.user,likedVideoIds:toggle(s.user.likedVideoIds,id),dislikedVideoIds:s.user.dislikedVideoIds.filter(x=>x!==id)}}));},
 toggleDislike: id => {if(get().videos[id])set(s=>({user:{...s.user,dislikedVideoIds:toggle(s.user.dislikedVideoIds,id),likedVideoIds:s.user.likedVideoIds.filter(x=>x!==id)}}));},
 toggleSave: id => {if(get().videos[id])set(s=>({user:{...s.user,savedVideoIds:toggle(s.user.savedVideoIds,id)}}));},
 toggleSubscribe: id => {if(get().channels[id]&&id!==get().user.id)set(s=>({user:{...s.user,subscribedChannelIds:toggle(s.user.subscribedChannelIds,id)}}));},
 report: (videoId,reason) => {
  const s=get();if(!get().videos[videoId]||!REPORT_REASONS.some(r=>r===reason))return null;
  const prior=Object.values(s.reports).find(r=>r.videoId===videoId&&r.reporterId===s.user.id);if(prior)return prior.id;
  const id=newUuid(),key=`report:${videoId}`,drafts={...s.drafts};delete drafts[key];
  set({reports:{...s.reports,[id]:{id,videoId,reporterId:s.user.id,reason,details:s.drafts[key]?.trim()||'',createdAt:TimeService.now()}},user:{...s.user,reportIds:[...s.user.reportIds,id]},drafts});return id;
 },
 updateProfile: (field,value) => {
  if(typeof value!=='string'||!['avatar','description','name'].includes(field))return false;
  if(field==='avatar'&&MediaService.getMediaItem(value)?.type!=='image')return false;
  if(field==='name'){value=value.trim();if(!value||value.length>100)return false;}
  if(field==='description'&&value.length>1000)return false;
  const s=get();if(s.user[field]===value)return true;const id=newUuid();
  set({user:{...s.user,[field]:value},profileEdits:{...s.profileEdits,[id]:{id,field,value,createdAt:TimeService.now()}},profileEditIds:[...s.profileEditIds,id]});return true;
 },
 recordWatch: id => {if(get().videos[id])set(s=>({historyVideoIds:[id,...s.historyVideoIds.filter(x=>x!==id)]}));},
 recordSearch: query => {const q=query.trim();if(q)set(s=>({searchHistory:[q,...s.searchHistory.filter(x=>x!==q)].slice(0,20)}));},
}));
