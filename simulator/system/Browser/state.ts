import { createAppStoreWithActions, memoSelector } from '../../os/createAppStore';
import { now } from '../../os/TimeService';
import { newUuid } from '../../os/utils/uuid';
import { BROWSER_CONFIG } from './data';
import { findBrowserContent } from './content';

export interface Tab { id: string; url: string; title: string; history?: string[]; historyIndex?: number }
export interface BrowserComment { id: string; contentId: string; text: string; author: string; createdAt: number; parentId?: string }
interface BrowserState {
  tabs: Tab[]; activeTabId: string; visitedUrls: string[]; bookmarks: string[];
  comments: BrowserComment[]; commentDrafts: Record<string,string>; commentReplyTargets: Record<string,string|null>; likedContent: string[]; followedAuthors: string[];
}
interface BrowserActions {
  setActiveTabId: (id:string)=>void; navigateTab:(id:string,url:string)=>void;
  addTab:()=>string; closeTab:(id:string)=>{newActiveTabId:string;newActiveTabHasUrl:boolean}; goHome:(id:string)=>void;
  travel:(id:string,delta:number)=>boolean; trackVisitedUrl:(url:string)=>void; clearHistory:()=>void;
  toggleBookmark:(url:string)=>void; toggleLike:(id:string)=>void; toggleFollow:(author:string)=>void;
  setCommentDraft:(id:string,text:string)=>void; setCommentReply:(id:string,parentId:string|null)=>void; sendComment:(id:string,parentId?:string)=>boolean;
}
export function tabHistory(tab:Tab){
  // Older persisted tabs only have url/title. Preserve that page when adding history.
  const history=tab.history?.length?tab.history:tab.url?['',tab.url]:[''];
  const index=Math.max(0,Math.min(tab.historyIndex??history.length-1,history.length-1));
  return {history,index};
}
function titleFor(url:string){if(!url)return '主页';if(url.startsWith('browser://'))return findBrowserContent(url.split('/').pop()??'')?.title??'资讯';try{return new URL(url).hostname;}catch{return url;}}
export const useBrowserStore=createAppStoreWithActions<BrowserState,BrowserActions>('browser',{
  tabs:BROWSER_CONFIG.tabs as Tab[],activeTabId:BROWSER_CONFIG.activeTabId,visitedUrls:BROWSER_CONFIG.visitedUrls,
  bookmarks:[],comments:[],commentDrafts:{},commentReplyTargets:{},likedContent:[],followedAuthors:[],
},(set,get)=>({
  setActiveTabId:id=>{if(get().tabs.some(t=>t.id===id))set({activeTabId:id});},
  navigateTab:(id,url)=>{
    if(url&&!/^https?:\/\//i.test(url)&&!/^browser:\/\/(article|video)\/[\w-]+$/.test(url))return;
    set(s=>({tabs:s.tabs.map(t=>{if(t.id!==id||t.url===url)return t;const {history,index}=tabHistory(t);const next=[...history.slice(0,index+1),url];return {...t,url,title:titleFor(url),history:next,historyIndex:next.length-1};})}));
    if(url)get().trackVisitedUrl(url);
  },
  addTab:()=>{const id=newUuid();set(s=>({tabs:[...s.tabs,{id,url:'',title:'主页',history:[''],historyIndex:0}],activeTabId:id}));return id;},
  closeTab:id=>{
    const s=get(),target=s.tabs.find(t=>t.id===id);
    if(!target)return {newActiveTabId:s.activeTabId,newActiveTabHasUrl:!!s.tabs.find(t=>t.id===s.activeTabId)?.url};
    const tabs=s.tabs.filter(t=>t.id!==id);
    if(!tabs.length)tabs.push({id:newUuid(),url:'',title:'主页',history:[''],historyIndex:0});
    const active=tabs.find(t=>t.id===s.activeTabId)??tabs[0];set({tabs,activeTabId:active.id});return {newActiveTabId:active.id,newActiveTabHasUrl:!!active.url};
  },
  goHome:id=>get().navigateTab(id,''),
  travel:(id,delta)=>{const tab=get().tabs.find(t=>t.id===id);if(!tab||!Number.isInteger(delta))return false;const {history,index}=tabHistory(tab),next=index+delta;if(next<0||next>=history.length)return false;set(s=>({tabs:s.tabs.map(t=>t.id===id?{...t,url:history[next],title:titleFor(history[next]),history,historyIndex:next}:t)}));return true;},
  trackVisitedUrl:url=>{if(url)set(s=>({visitedUrls:[...s.visitedUrls.filter(v=>v!==url),url].slice(-200)}));},
  clearHistory:()=>set({visitedUrls:[]}),
  toggleBookmark:url=>{if(url)set(s=>({bookmarks:s.bookmarks.includes(url)?s.bookmarks.filter(x=>x!==url):[...s.bookmarks,url]}));},
  toggleLike:id=>{if(findBrowserContent(id))set(s=>({likedContent:s.likedContent.includes(id)?s.likedContent.filter(x=>x!==id):[...s.likedContent,id]}));},
  toggleFollow:author=>set(s=>({followedAuthors:s.followedAuthors.includes(author)?s.followedAuthors.filter(x=>x!==author):[...s.followedAuthors,author]})),
  setCommentDraft:(id,text)=>{if(findBrowserContent(id))set(s=>({commentDrafts:{...s.commentDrafts,[id]:text.slice(0,1000)}}));},
  setCommentReply:(id,parentId)=>{if(findBrowserContent(id)&&(parentId===null||get().comments.some(c=>c.id===parentId&&c.contentId===id)))set(s=>({commentReplyTargets:{...s.commentReplyTargets,[id]:parentId}}));},
  sendComment:(id,parentId)=>{
    const s=get(),text=s.commentDrafts[id]?.trim(),replyTo=parentId??s.commentReplyTargets[id];if(!findBrowserContent(id)||!text||replyTo&&!s.comments.some(c=>c.id===replyTo&&c.contentId===id))return false;
    set({comments:[...s.comments,{id:newUuid(),contentId:id,text,author:'浏览器用户',createdAt:now(),...(replyTo?{parentId:replyTo}:{})}],commentDrafts:{...s.commentDrafts,[id]:''},commentReplyTargets:{...s.commentReplyTargets,[id]:null}});return true;
  },
}));
export const selectActiveTab=memoSelector((s:BrowserState&BrowserActions)=>({tabs:s.tabs,activeTabId:s.activeTabId}),({tabs,activeTabId})=>tabs.find(t=>t.id===activeTabId)||tabs[0]);
