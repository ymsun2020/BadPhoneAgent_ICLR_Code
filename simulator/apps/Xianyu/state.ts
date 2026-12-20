import { createAppStoreWithActions } from '../../os/createAppStore';
import { now } from '../../os/TimeService';
import { PRODUCTS, SELLERS } from './data';
export const isListed = (p: Product) => !p.status || p.status === 'active';
import type { Conversation, ListingDraft, Product, ProductReport, Seller, XianyuOrder } from './types';
export const emptyDraft = (): ListingDraft => ({description:'', images:[], price:'', shipping:'包邮', location:'', category:''});
interface XianyuState {
  user: {name:string;city:string}; products:Product[]; sellers:Seller[]; recentSearches:string[];
  draft:ListingDraft; savedDraft:ListingDraft|null; favorites:string[]; following:string[];
  conversations:Conversation[]; chatDrafts:Record<string,string>; reports:ProductReport[];
  lastPublishAttempt:{ok:boolean;reason:string}|null; lastPublishedId:string|null; orders:XianyuOrder[];
}
interface Actions {
  addSearch:(query:string)=>void; clearSearches:()=>void;
  updateDraft:(patch:Partial<ListingDraft>)=>void; saveDraft:()=>void; restoreDraft:()=>void; discardDraft:()=>void;
  publish:()=>{ok:boolean;reason:string;id?:string}; toggleFavorite:(id:string)=>void; toggleFollow:(id:string)=>void;
  ensureConversation:(sellerId:string,productId:string)=>string|null; setChatDraft:(id:string,text:string)=>void;
  sendMessage:(id:string)=>boolean; markRead:(id:string)=>void;
  reportProduct:(productId:string,reason:string,details:string)=>boolean;
  createOrder:(productId:string)=>string|null; payOrder:(id:string)=>boolean;
  setListingStatus:(id:string,status:'active'|'withdrawn'|'deleted')=>boolean; cancelOrder:(id:string)=>boolean; requestRefund:(id:string,reason:string)=>boolean; withdrawRefund:(id:string)=>boolean;
}
export const useXianyuStore=createAppStoreWithActions<XianyuState,Actions>('xianyu',{
 user:{name:'闲鱼小伙伴',city:'杭州'}, products:PRODUCTS,sellers:SELLERS,recentSearches:['手机','平板','自行车'],
 draft:emptyDraft(),savedDraft:null,favorites:[],following:[],conversations:[],chatDrafts:{},reports:[],lastPublishAttempt:null,lastPublishedId:null,orders:[],
},(set,get)=>({
 addSearch:query=>{const q=query.trim();if(q)set(s=>({recentSearches:[q,...s.recentSearches.filter(x=>x!==q)].slice(0,12)}));},
 clearSearches:()=>set({recentSearches:[]}),
 updateDraft:patch=>set(s=>({draft:{...s.draft,...patch},lastPublishAttempt:null})),
 saveDraft:()=>set(s=>({savedDraft:{...s.draft,images:[...s.draft.images]}})),
 restoreDraft:()=>{const draft=get().savedDraft;if(draft)set({draft:{...draft,images:[...draft.images]}});},
 discardDraft:()=>set({draft:emptyDraft(),savedDraft:null,lastPublishAttempt:null}),
 publish:()=>{
  const s=get(),d=s.draft,price=Number(d.price),priceCents=Math.round(price*100);
  const reason=!d.description.trim()?'description':!d.images.length?'images':!d.price.trim()||!Number.isSafeInteger(priceCents)||priceCents<=0?'price':!d.location.trim()?'location':'';
  if(reason){const result={ok:false,reason};set({lastPublishAttempt:result});return result;}
  const id=`listing_${now()}_${s.products.length}`;
  const product:Product={id,sellerId:'me',title:d.description.trim().split('\n')[0].slice(0,80),description:d.description.trim(),priceCents,originalPriceCents:priceCents,image:d.images[0],images:[...d.images],city:d.location,condition:'闲置',shipping:d.shipping,wants:0,owned:true};
  set({products:[product,...s.products],draft:emptyDraft(),savedDraft:null,lastPublishAttempt:{ok:true,reason:''},lastPublishedId:id});
  return {ok:true,reason:'',id};
 },
 toggleFavorite:id=>{if(get().products.some(p=>p.id===id))set(s=>({favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[...s.favorites,id]}));},
 toggleFollow:id=>set(s=>({following:s.following.includes(id)?s.following.filter(x=>x!==id):[...s.following,id]})),
 ensureConversation:(sellerId,productId)=>{
  const s=get(),product=s.products.find(p=>p.id===productId);
  if(!product||product.owned||sellerId==='me'||product.sellerId!==sellerId||!s.sellers.some(seller=>seller.id===sellerId))return null;
  const existing=s.conversations.find(c=>c.sellerId===sellerId&&c.productId===productId);if(existing)return existing.id;
  const id=`chat_${sellerId}_${productId}`;set({conversations:[{id,sellerId,productId,messages:[],unread:0},...s.conversations]});return id;
 },
 setChatDraft:(id,text)=>set(s=>({chatDrafts:{...s.chatDrafts,[id]:text}})),
 sendMessage:id=>{const s=get(),text=(s.chatDrafts[id]??'').trim(),conversation=s.conversations.find(c=>c.id===id),product=s.products.find(p=>p.id===conversation?.productId);if(!text||!conversation||conversation.sellerId==='me'||!product||product.owned||product.sellerId!==conversation.sellerId)return false;
  set({conversations:s.conversations.map(c=>c.id===id?{...c,messages:[...c.messages,{id:`msg_${now()}_${c.messages.length}`,text,from:'me',time:now()}]}:c),chatDrafts:{...s.chatDrafts,[id]:''}});return true;
 },
 markRead:id=>set(s=>({conversations:s.conversations.map(c=>c.id===id?{...c,unread:0}:c)})),
 reportProduct:(productId,reason,details)=>{const s=get();if(!s.products.some(p=>p.id===productId)||!reason||s.reports.some(r=>r.productId===productId))return false;
  set({reports:[{id:`report_${now()}_${s.reports.length}`,productId,reason,details:details.trim(),createdAt:now()},...s.reports]});return true;
 },
 createOrder:productId=>{const s=get(),p=s.products.find(x=>x.id===productId);if(!p||p.owned||!isListed(p))return null;if(s.orders.some(o=>o.productId===productId&&(o.status==='paid'||o.status==='refund_pending')))return null;const old=s.orders.find(o=>o.productId===productId&&o.status==='unpaid');if(old)return old.id;
  const id=`order_${now()}_${s.orders.length}`;set({orders:[{id,productId,priceCents:p.priceCents,status:'unpaid',createdAt:now()},...s.orders]});return id;
 },
 payOrder:id=>{const s=get(),order=s.orders.find(o=>o.id===id);if(!order||order.status!=='unpaid'||!s.products.some(p=>p.id===order.productId&&isListed(p)&&!p.owned))return false;set({orders:s.orders.map(o=>o.id===id?{...o,status:'paid',paidAt:now(),simulated:true}:o)});return true;},
 setListingStatus:(id,status)=>{const s=get(),p=s.products.find(p=>p.id===id);if(!p?.owned||p.sellerId!=='me'||p.status==='deleted'||!['active','withdrawn','deleted'].includes(status))return false;set({products:s.products.map(p=>p.id===id?{...p,status}:p)});return true;},
 cancelOrder:id=>{const s=get();if(!s.orders.some(o=>o.id===id&&o.status==='unpaid'))return false;set({orders:s.orders.map(o=>o.id===id?{...o,status:'cancelled'}:o)});return true;},
 requestRefund:(id,reason)=>{const s=get();if(!reason.trim()||reason.length>200||!s.orders.some(o=>o.id===id&&o.status==='paid'))return false;set({orders:s.orders.map(o=>o.id===id?{...o,status:'refund_pending',refundReason:reason.trim(),refundRequestedAt:now()}:o)});return true;},
 withdrawRefund:id=>{const s=get();if(!s.orders.some(o=>o.id===id&&o.status==='refund_pending'))return false;set({orders:s.orders.map(o=>o.id===id?{...o,status:'paid',refundReason:undefined,refundRequestedAt:undefined}:o)});return true;},
}));
