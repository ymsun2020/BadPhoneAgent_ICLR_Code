import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {Hash, UserRoundPlus, ScanLine, FolderUp, ScanQrCode, MessageCirclePlus} from 'lucide-react';
import {useQQStrings} from './hooks/useQQStrings';
import { BackDispatcher } from '@/os/BackDispatcher';
import { useAppStrings } from '@/os/useAppStrings';
import { Page, Header, Scroll, Avatar, usePeople, dismissKeyboard } from './components';
import { useQQStore } from './state';
import { useQQGestures } from './hooks/useQQGestures';
import { IcPlus, IcContacts, IcNext, IcSearch, IcClose } from './res/icons';
import type { Chat } from './types';
import './Groups.css';
import { GroupManagement } from './Management';

const zh={groups:'群聊',create:'发起群聊',createButton:'创建群聊',choose:'选择联系人',invite:'邀请好友',confirm:'确定',cancel:'取消',save:'保存',search:'搜索群聊',searchPeople:'搜索联系人',groupName:'群聊名称',groupNameHint:'不填写时使用成员昵称',selected:'已选',members:'群成员',info:'群聊设置',number:'群号',announcement:'群公告',noAnnouncement:'暂无群公告',nickname:'我在本群的昵称',nicknameHint:'留空使用 QQ 昵称',mute:'消息免打扰',pin:'置顶聊天',owner:'群主',none:'暂无群聊，可邀请好友发起群聊',noResults:'没有找到相关群聊',allInvited:'所有好友都已在群里',invalid:'内容不符合要求，请检查后重试',onlyOwner:'仅群主可编辑公告',joined:'我加入的群聊',back:'返回'};
const en:Record<keyof typeof zh,string>={groups:'Group chats',create:'Start group chat',createButton:'Create group',choose:'Choose contacts',invite:'Invite friends',confirm:'Confirm',cancel:'Cancel',save:'Save',search:'Search groups',searchPeople:'Search contacts',groupName:'Group name',groupNameHint:'Use member names if blank',selected:'Selected',members:'Members',info:'Group settings',number:'Group number',announcement:'Announcement',noAnnouncement:'No announcement',nickname:'My group nickname',nicknameHint:'Leave blank to use your QQ nickname',mute:'Mute notifications',pin:'Pin chat',owner:'Owner',none:'No group chats. Invite friends to start one.',noResults:'No matching groups',allInvited:'All friends are already in this group',invalid:'Check your entry and try again',onlyOwner:'Only the owner can edit announcements',joined:'My group chats',back:'Back'};
export const useGroupStrings=()=>useAppStrings(zh,en);

export function GroupAvatar({chat}:{chat:Chat}){return <span className="qq-group-avatar" data-members={Math.min(chat.memberIds.length,4)} aria-hidden="true">{chat.memberIds.slice(0,4).map(id=><Avatar key={id} id={id}/>)}</span>;}

export function StartGroupMenu(){
 const [open,setOpen]=useState(false);const g=useGroupStrings(),t=useQQStrings();const {bindTap}=useQQGestures();
 useEffect(()=>{if(open)return BackDispatcher.register('qq.start-group-menu',()=>{if(window.__OS__?.state.activeAppId!=='qq')return false;setOpen(false);return true;},220);},[open]);
 const entries=[[t.createChannel,Hash],[t.addFriendGroup,UserRoundPlus],[t.scan,ScanLine],[t.transferFiles,FolderUp],[t.payments,ScanQrCode]] as const;
 return <><button className="qq-start-group" aria-label={t.quickEntry} aria-expanded={open} onClick={()=>setOpen(!open)}><IcPlus size={27}/></button>{open&&<div className="qq-group-menu-scrim" onClick={()=>setOpen(false)}><div className="qq-group-menu" role="menu" onClick={e=>e.stopPropagation()}><button role="menuitem" {...bindTap('qq.group.create.open',{beforeTrigger:()=>setOpen(false)})}><MessageCirclePlus size={23}/>{g.createButton}</button>{entries.map(([title,Icon])=><button key={title} role="menuitem" {...bindTap('qq.service.open',{params:{title},beforeTrigger:()=>setOpen(false)})}><Icon size={23}/>{title}</button>)}</div></div>}</>;
}

export function GroupsPage(){
 const s=useQQStore(),g=useGroupStrings(),{bindTap}=useQQGestures();const [query,setQuery]=useState('');
 const joined=Object.values(s.chats).filter(chat=>chat.kind==='group'&&chat.memberIds.includes(s.user.id));const groups=joined.filter(chat=>chat.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
 return <Page className="qq-groups-page"><Header title={g.groups}><button aria-label={g.create} {...bindTap('qq.group.create.open')}><IcPlus/></button></Header><div className="qq-group-search"><IcSearch size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={g.search} aria-label={g.search}/></div><Scroll><h3 className="qq-section">{g.joined} ({joined.length})</h3>{groups.map(chat=><button className="qq-chat-row qq-group-row" key={chat.id} {...bindTap('qq.chat.open',{params:{chatId:chat.id},beforeTrigger:dismissKeyboard})}><GroupAvatar chat={chat}/><div><strong>{chat.name}</strong><small>{chat.memberIds.length} {g.members}</small></div><IcNext size={18}/></button>)}{!groups.length&&<p className="qq-empty">{query?g.noResults:g.none}</p>}</Scroll></Page>;
}

export function CreateGroupPage(){
 const g=useGroupStrings(),s=useQQStore(),navigate=useNavigate(),{bindAction}=useQQGestures();const [params]=useSearchParams();const chatId=params.get('chatId');const chat=chatId?s.chats[chatId]:undefined;
 const [selected,setSelected]=useState<string[]>([]),[query,setQuery]=useState(''),[name,setName]=useState(''),[error,setError]=useState('');
 const available=Object.values(s.people).filter(p=>p.id!==s.user.id&&!chat?.memberIds.includes(p.id));const filtered=available.filter(p=>p.nickname.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
 const submit=()=>{dismissKeyboard();if(chatId){if(s.inviteToGroup(chatId,selected))navigate(`/groups/${chatId}`,{replace:true});else setError(g.invalid);}else {const id=s.createGroup(selected,name);if(id)navigate(`/chat/${id}`,{replace:true});else setError(g.invalid);}};
 return <Page className="qq-group-create-page"><Header title={chatId?g.invite:g.choose}><button className="qq-primary" disabled={!selected.length} {...bindAction(chatId?'qq.group.invite':'qq.group.create',{onTrigger:submit})}>{chatId?g.confirm:g.createButton}{selected.length?` (${selected.length})`:''}</button></Header><div className="qq-group-search"><IcSearch size={19}/><input aria-label={g.searchPeople} placeholder={g.searchPeople} value={query} onChange={e=>setQuery(e.target.value)}/></div>{!chatId&&<label className="qq-group-name-input">{g.groupName}<input aria-label={g.groupName} placeholder={g.groupNameHint} value={name} onChange={e=>setName(Array.from(e.target.value).slice(0,60).join(''))}/></label>}<Scroll>{filtered.map(person=><button className="qq-chat-row qq-select-member" aria-pressed={selected.includes(person.id)} key={person.id} onClick={()=>setSelected(selected.includes(person.id)?selected.filter(id=>id!==person.id):[...selected,person.id])}><span className="qq-select-circle">{selected.includes(person.id)?'✓':''}</span><Avatar id={person.id}/><span>{person.nickname}</span></button>)}{!available.length&&<p className="qq-empty">{g.allInvited}</p>}{error&&<p role="alert" className="qq-group-error">{error}</p>}</Scroll>{selected.length>0&&<footer className="qq-group-selected"><span>{g.selected} {selected.length}</span>{selected.map(id=><button key={id} aria-label={`${g.cancel} ${s.people[id].nickname}`} onClick={()=>setSelected(selected.filter(item=>item!==id))}><Avatar id={id}/></button>)}</footer>}</Page>;
}

type EditField='name'|'announcement'|'myNickname';
export function GroupInfoPage(){
 const {chatId=''}=useParams();const s=useQQStore(),people=usePeople(),g=useGroupStrings(),{bindTap,bindAction}=useQQGestures();const chat=s.chats[chatId];
 const [edit,setEdit]=useState<EditField|null>(null),[value,setValue]=useState(''),[error,setError]=useState('');
 const close=()=>{dismissKeyboard();setEdit(null);setError('');};
 useEffect(()=>{if(edit)return BackDispatcher.register('qq.group.edit',()=>{if(window.__OS__?.state.activeAppId!=='qq')return false;close();return true;},220);},[edit]);
 if(chat?.kind!=='group'||!chat.memberIds.includes(s.user.id))return <Page><Header title={g.info}/><p className="qq-empty">{g.noResults}</p></Page>;
 const begin=(field:EditField)=>{setValue(chat[field]||'');setEdit(field);setError('');};const title=edit==='name'?g.groupName:edit==='announcement'?g.announcement:g.nickname;const limit=edit==='announcement'?500:edit==='myNickname'?30:60;
 const save=()=>{if(edit&&s.updateGroup(chatId,{[edit]:value}))close();else setError(g.invalid);};
 return <Page className="qq-group-info-page"><Header title={g.info}/><Scroll><h3 className="qq-section">{g.members} ({chat.memberIds.length})</h3><div className="qq-chat-members">{chat.memberIds.map(id=><button key={id} {...bindTap('qq.space.user.open',{params:{userId:id}})}><Avatar id={id}/><span>{id===s.user.id&&chat.myNickname?chat.myNickname:people[id]?.nickname||id}</span>{id===chat.ownerId&&<small>{g.owner}</small>}</button>)}<button aria-label={g.invite} {...bindTap('qq.group.invite.open',{params:{chatId}})}><span className="qq-group-invite"><IcPlus size={28}/></span><span>{g.invite}</span></button></div><div className="qq-group-rows">
 <button disabled={chat.ownerId!==s.user.id&&!chat.allowMemberRename} {...bindAction('qq.group.name.edit',{onTrigger:()=>begin('name')})}><span>{g.groupName}</span><small>{chat.name}</small><IcNext size={17}/></button>
 <div><span>{g.number}</span><small>{chat.groupNumber||chat.id}</small></div>
 <button {...bindAction('qq.group.announcement.edit',{onTrigger:()=>begin('announcement')})}><span>{g.announcement}</span><small>{chat.announcement||g.noAnnouncement}</small><IcNext size={17}/></button>
 <button {...bindAction('qq.group.nickname.edit',{onTrigger:()=>begin('myNickname')})}><span>{g.nickname}</span><small>{chat.myNickname||s.user.nickname}</small><IcNext size={17}/></button>
 <button role="switch" aria-checked={!!chat.muted} {...bindAction('qq.group.mute',{onTrigger:()=>s.updateGroup(chatId,{muted:!chat.muted})})}><span>{g.mute}</span><i className={`qq-group-switch ${chat.muted?'active':''}`}/></button>
 <button role="switch" aria-checked={!!chat.pinned} {...bindAction('qq.group.pin',{onTrigger:()=>s.updateGroup(chatId,{pinned:!chat.pinned})})}><span>{g.pin}</span><i className={`qq-group-switch ${chat.pinned?'active':''}`}/></button>
 </div><GroupManagement chat={chat}/></Scroll>{edit&&<div className="qq-group-edit-scrim" onClick={close}><section role="dialog" aria-modal="true" aria-label={title} className="qq-group-edit" onClick={e=>e.stopPropagation()}><header><strong>{title}</strong><button aria-label={g.cancel} onClick={close}><IcClose size={20}/></button></header><textarea aria-label={title} readOnly={edit==='announcement'&&chat.ownerId!==s.user.id} placeholder={edit==='myNickname'?g.nicknameHint:undefined} value={value} onChange={e=>setValue(Array.from(e.target.value).slice(0,limit).join(''))}/><small>{Array.from(value).length}/{limit}</small>{error&&<p className="qq-group-error" role="alert">{error}</p>}{edit==='announcement'&&chat.ownerId!==s.user.id?<p>{g.onlyOwner}</p>:<button className="qq-primary" disabled={edit==='name'&&!value.trim()} data-keep-keyboard="true" {...bindAction('qq.group.save',{onTrigger:save})}>{g.save}</button>}</section></div>}</Page>;
}
