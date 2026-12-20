import {useState} from 'react';
import {BellOff, ChevronDown, ChevronRight, Plus, Star, Sparkles, Gamepad2, Joystick, Sprout, Clapperboard, BookOpen} from 'lucide-react';
import {useSearchParams,useNavigate} from 'react-router-dom';
import {Page,Header,Scroll,Avatar,MainHeader,AccountDrawer,SearchButton,usePeople,dismissKeyboard} from '../components';
import {useQQStrings} from '../hooks/useQQStrings';
import {useQQGestures} from '../hooks/useQQGestures';
import {useQQStore} from '../state';
import {PostCard} from './Space';
import {IcNext,IcSearch,IcContacts} from '../res/icons';
import * as TimeService from '@/os/TimeService';
import { GroupAvatar, useGroupStrings } from '../groups';
export function MessagesPage(){
 const t=useQQStrings(),s=useQQStore(),people=usePeople(),{bindTap}=useQQGestures();
 const latest=new Map<string,typeof s.messages[string]>();
 s.messageIds.forEach(id=>{const message=s.messages[id];if(message&&(!latest.has(message.chatId)||message.createdAt>=latest.get(message.chatId)!.createdAt))latest.set(message.chatId,message);});
 const chats=Object.values(s.chats).filter(c=>c.memberIds.includes(s.user.id)).sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned)||(latest.get(b.id)?.createdAt||0)-(latest.get(a.id)?.createdAt||0));
 const stamp=(timestamp:number)=>{const date=TimeService.fromTimestamp(timestamp),now=TimeService.getDate();return date.toDateString()===now.toDateString()?`${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`:`${String(date.getMonth()+1).padStart(2,'0')}/${String(date.getDate()).padStart(2,'0')}`;};
 return <Page tabs><MainHeader/><Scroll><SearchButton/>{chats.map(c=>{const message=latest.get(c.id),peer=c.kind==='direct'?c.memberIds.find(id=>id!==s.user.id):undefined;return <button className={`qq-chat-row qq-conversation-row ${c.pinned?'qq-conversation-pinned':''}`} data-chat-id={c.id} key={c.id} {...bindTap('qq.chat.open',{params:{chatId:c.id}})}>{c.kind==='group'?<GroupAvatar chat={c}/>:peer&&people[peer]?<Avatar id={peer}/>:<span className="qq-conversation-group"><IcContacts/></span>}<div><h3>{c.name}</h3><p>{s.drafts[`chat:${c.id}`]?.body?<><span className="qq-draft-label">{t.draftLabel}</span>{s.drafts[`chat:${c.id}`].body}</>:(message?.body?(c.kind==='group'&&message.kind!=='system'?`${people[message.senderId]?.nickname||''}: ${message.body}`:message.body):'')||message?.file?.name||(message?.imagePath||message?.images?.length?t.imageMessage:'')||t.noMessages}</p></div>{message&&<time>{stamp(message.createdAt)}{c.muted&&<span aria-label={t.muted} className="qq-mute-mark"><BellOff size={12}/></span>}</time>}</button>;})}</Scroll><AccountDrawer/></Page>;
}
export { GroupsPage } from '../groups';
export { ChatPage } from './Chat';
export function ContactsPage(){
 const navigate=useNavigate(),t=useQQStrings(),g=useGroupStrings(),s=useQQStore(),people=usePeople(),{bindTap}=useQQGestures();
 const [params,setParams]=useSearchParams(),category=params.get('category')||'groups';
 const expanded=Object.fromEntries((params.get('expanded')??'created').split(',').filter(Boolean).map(key=>[key,true]));
 const friends=Object.values(people).filter(p=>p.id!==s.user.id),groups=Object.values(s.chats).filter(c=>c.kind==='group'&&c.memberIds.includes(s.user.id));
 const toggle=(key:string)=>{const next=new URLSearchParams(params);next.set('expanded',Object.keys({...expanded,[key]:!expanded[key]}).filter(k=>k===key?!expanded[key]:expanded[k]).join(','));setParams(next,{replace:true});};
 const friendRows=friends.map(p=><button className="qq-chat-row qq-contact-row" key={p.id} {...bindTap('qq.space.user.open',{params:{userId:p.id}})}><Avatar id={p.id}/><span>{p.nickname}</span></button>);
 const categories=[['groups',t.contactGroups],['friends',t.friends],['chats',t.groupChats],['channels',t.channels],['devices',t.devices]];
 return <Page tabs className="qq-contacts-page"><MainHeader/><Scroll><SearchButton/>
 <div className="qq-contact-links"><button data-transition="qq.newFriends.open" onClick={()=>navigate('/new-friends')}>{t.newFriends}<IcNext size={18}/></button><button {...bindTap('qq.service.open',{params:{title:t.groupNotifications}})}>{t.groupNotifications}<IcNext size={18}/></button></div>
 <div className="qq-contact-categories" role="tablist" aria-label={t.contacts}>{categories.map(([key,label])=><button role="tab" key={key} aria-selected={category===key} data-action="qq.contacts.category" onClick={()=>{const next=new URLSearchParams(params);next.set('category',key);setParams(next,{replace:true});}}>{label}</button>)}</div>
 <div role="tabpanel">
 {category==='groups'&&<>{[['care',t.specialCare,0],['friends',t.myFriends,friends.length]].map(([key,label,count])=><div key={key}><button className="qq-contact-disclosure" data-action="qq.contacts.expand" aria-expanded={!!expanded[key]} onClick={()=>toggle(String(key))}>{expanded[key]?<ChevronDown size={16}/>:<ChevronRight size={16}/>}<span>{label}</span><small>{count}/{count}</small></button>{key==='friends'&&expanded[key]&&friendRows}</div>)}</>}
 {category==='friends'&&friendRows}
 {category==='chats'&&['created','joined'].map(key=>{const owned=key==='created',list=groups.filter(c=>(c.ownerId===s.user.id)===owned);return <div key={key}><button className="qq-contact-disclosure" data-action="qq.contacts.expand" aria-expanded={!!expanded[key]} onClick={()=>toggle(key)}>{expanded[key]?<ChevronDown size={16}/>:<ChevronRight size={16}/>}<span>{owned?t.createdGroups:t.joinedGroups}</span><small>{list.length}</small></button>{expanded[key]&&<>{owned&&<button className="qq-chat-row qq-contact-row" {...bindTap('qq.group.create.open')}><span className="qq-contact-create"><Plus/></span><span>{g.createButton}</span></button>}{list.map(c=><button className="qq-chat-row qq-contact-row" key={c.id} {...bindTap('qq.chat.open',{params:{chatId:c.id}})}><GroupAvatar chat={c}/><span>{c.name} <small>({c.memberIds.length})</small></span></button>)}</>}</div>;})}
 {(category==='channels'||category==='devices')&&<p className="qq-empty">{t.noContent}</p>}
 </div></Scroll><AccountDrawer/></Page>;
}
export function DynamicsPage(){
 const t=useQQStrings(),{bindTap}=useQQGestures();
 const sections=[[[t.space,Star,'#ffc700'],[t.brainShow,Sparkles,'#ffd33c']],[[t.gameCenter,Gamepad2,'#20b4e8'],[t.miniGames,Joystick,'#20b4e8'],[t.farm,Sprout,'#6ac790']],[[t.comics,Clapperboard,'#b5b8bd'],[t.novels,BookOpen,'#f4c85a']]] as const;
 return <Page tabs className="qq-dynamics-page"><MainHeader/><Scroll><SearchButton/>{sections.map((section,index)=><div className="qq-dynamic-section" key={index}>{section.map(([title,Icon,color])=><button className="qq-dynamic-row" key={title} {...(title===t.space?bindTap('qq.space.open'):bindTap('qq.service.open',{params:{title}}))}><Icon size={24} color={color}/><span>{title}</span><IcNext size={18}/></button>)}</div>)}</Scroll><AccountDrawer/></Page>;
}
export {ChannelsPage} from './Channels';
export function ServicePage(){const t=useQQStrings(),[q]=useSearchParams();return <Page><Header title={q.get('title')||t.more}/><Scroll><p className="qq-empty" role="status">{t.serviceUnavailable}</p></Scroll></Page>;}
export function SearchPage(){
 const [q]=useSearchParams(),[input,setInput]=useState(q.get('q')||''),query=q.get('q')?.trim().toLocaleLowerCase()||'',t=useQQStrings(),s=useQQStore(),people=usePeople(),{bindTap,go}=useQQGestures();
 const found=Object.values(people).filter(p=>p.id!==s.user.id&&query&&p.nickname.toLocaleLowerCase().includes(query));
 const groups=Object.values(s.chats).filter(c=>c.kind==='group'&&c.memberIds.includes(s.user.id)&&query&&c.name.toLocaleLowerCase().includes(query));
 const posts=s.feedIds.filter(id=>query&&s.posts[id].body.toLocaleLowerCase().includes(query));
 return <Page><Header><form className="qq-search-form" onSubmit={e=>{e.preventDefault();dismissKeyboard();go('qq.search.submit',{q:input});}}><input autoFocus aria-label={t.search} placeholder={t.searchHint} value={input} data-action="qq.search.input" data-action-type="input" onChange={e=>setInput(e.target.value)}/><button aria-label={t.search} type="submit"><IcSearch/></button></form></Header><Scroll>
 {found.length>0&&<h3 className="qq-section">{t.contacts}</h3>}
 {found.map(p=>{const chat=Object.values(s.chats).find(c=>c.kind==='direct'&&c.memberIds.includes(p.id)&&c.memberIds.includes(s.user.id));return <button className="qq-chat-row" key={p.id} {...(chat?bindTap('qq.chat.open',{params:{chatId:chat.id},beforeTrigger:dismissKeyboard}):bindTap('qq.space.user.open',{params:{userId:p.id},beforeTrigger:dismissKeyboard}))}><Avatar id={p.id}/><span>{p.nickname}</span><IcNext/></button>;})}
 {groups.length>0&&<h3 className="qq-section">{t.groupChats}</h3>}{groups.map(c=><button className="qq-chat-row" key={c.id} {...bindTap('qq.chat.open',{params:{chatId:c.id},beforeTrigger:dismissKeyboard})}><IcContacts/><span>{c.name}</span><IcNext/></button>)}
 {posts.length>0&&<h3 className="qq-section">{t.space}</h3>}{posts.map(id=><PostCard key={id} id={id}/>)}{query&&!found.length&&!groups.length&&!posts.length&&<p className="qq-empty">{t.noResults}</p>}</Scroll></Page>;
}
