import { createAppStoreWithActions } from '../../os/createAppStore';
import { now } from '../../os/TimeService';
import { newUuid } from '../../os/utils/uuid';
import { seedEntries, users, reportReasons, type Entry } from './data';
export interface Draft {id:string;title:string;body:string;images:string[];kind:Entry['kind'];circle:string;}
export interface ReportDraft {reason:string;text:string;images:string[];}
interface State {user:{name:string;bio:string};entries:Entry[];draft:Draft;savedDrafts:Draft[];searchHistory:string[];liked:string[];saved:string[];followed:string[];hidden:string[];comments:{id:string;entryId:string;text:string;author:string;createdAt:number}[];commentDrafts:Record<string,string>;reportDrafts:Record<string,ReportDraft>;reports:{id:string;targetId:string;reason:string;text:string;images:string[];createdAt:number}[];}
interface Actions {setDraft:(patch:Partial<Draft>)=>void;saveDraft:()=>void;loadDraft:(id:string)=>boolean;deleteDraft:(id:string)=>void;publish:()=>string|null;deleteEntry:(id:string)=>void;search:(q:string)=>void;clearSearch:()=>void;toggleLike:(id:string)=>void;toggleSave:(id:string)=>void;toggleFollow:(id:string)=>void;hideEntry:(id:string)=>void;setComment:(id:string,text:string)=>void;sendComment:(id:string)=>boolean;setReport:(id:string,patch:Partial<ReportDraft>)=>void;submitReport:(id:string)=>boolean;updateProfile:(name:string,bio:string)=>boolean;}
const blank=():Draft=>({id:'current',title:'',body:'',images:[],kind:'article',circle:''});
const toggle=(items:string[],id:string)=>items.includes(id)?items.filter(v=>v!==id):[...items,id];
export const useZhihuStore=createAppStoreWithActions<State,Actions>('zhihu',{
 user:{name:'知乎用户',bio:'分享知识，发现更大的世界'},entries:[],draft:blank(),savedDrafts:[],searchHistory:['求索'],liked:[],saved:[],followed:[],hidden:[],comments:[],commentDrafts:{},reportDrafts:{},reports:[],
},(set,get)=>({
 setDraft:patch=>set(s=>({draft:{...s.draft,...patch}})),
 saveDraft:()=>{const d=get().draft;if(!d.title.trim()&&!d.body.trim()&&!d.images.length)return;const id=d.id==='current'?`draft-${newUuid()}`:d.id;set(s=>({savedDrafts:[{...d,id},...s.savedDrafts.filter(v=>v.id!==id)],draft:blank()}));},
 loadDraft:id=>{const d=get().savedDrafts.find(v=>v.id===id);if(!d)return false;set({draft:{...d}});return true;},
 deleteDraft:id=>set(s=>({savedDrafts:s.savedDrafts.filter(d=>d.id!==id),...(s.draft.id===id?{draft:blank()}:{})})),
 publish:()=>{const s=get(),d=s.draft;if(!d.body.trim()&&!d.title.trim()&&!d.images.length)return null;const id=`entry-${newUuid()}`;set({entries:[{...d,id,title:d.title.trim(),body:d.body.trim(),images:[...d.images],authorId:'me',likes:0,createdAt:now(),owned:true},...s.entries],savedDrafts:s.savedDrafts.filter(v=>v.id!==d.id),draft:blank()});return id;},
 deleteEntry:id=>{if(!get().entries.some(e=>e.id===id&&e.owned))return;set(s=>({entries:s.entries.filter(e=>e.id!==id),saved:s.saved.filter(v=>v!==id),liked:s.liked.filter(v=>v!==id),comments:s.comments.filter(v=>v.entryId!==id)}));},
 search:q=>{const v=q.trim();if(v)set(s=>({searchHistory:[v,...s.searchHistory.filter(x=>x!==v)].slice(0,20)}));},clearSearch:()=>set({searchHistory:[]}),
 toggleLike:id=>set(s=>({liked:toggle(s.liked,id)})),toggleSave:id=>set(s=>({saved:toggle(s.saved,id)})),toggleFollow:id=>{if(users.some(u=>u.id===id))set(s=>({followed:toggle(s.followed,id)}));},hideEntry:id=>set(s=>({hidden:[...new Set([...s.hidden,id])]})),
 setComment:(id,text)=>set(s=>({commentDrafts:{...s.commentDrafts,[id]:text.slice(0,2000)}})),
 sendComment:id=>{const s=get(),text=s.commentDrafts[id]?.trim();if(!text||![...s.entries,...seedEntries].some(e=>e.id===id))return false;set({comments:[...s.comments,{id:`comment-${newUuid()}`,entryId:id,text,author:s.user.name,createdAt:now()}],commentDrafts:{...s.commentDrafts,[id]:''}});return true;},
 setReport:(id,patch)=>set(s=>({reportDrafts:{...s.reportDrafts,[id]:{...(s.reportDrafts[id]??{reason:'',text:'',images:[]}),...patch}}})),
 submitReport:id=>{const s=get(),d=s.reportDrafts[id];if(!d||!reportReasons.includes(d.reason)||![...s.entries,...seedEntries].some(e=>e.id===id))return false;set({reports:[...s.reports,{...d,targetId:id,id:`report-${newUuid()}`,createdAt:now()}],reportDrafts:{...s.reportDrafts,[id]:{reason:'',text:'',images:[]}}});return true;},
 updateProfile:(name,bio)=>{if(!name.trim()||name.length>20)return false;set({user:{name:name.trim(),bio:bio.slice(0,100)}});return true;},
}));
