import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BackDispatcher } from '@/os/BackDispatcher';
import { useLocale } from '@/os/locale';
import { Page, Header, Scroll, Avatar, dismissKeyboard } from './components';
import { useQQStore } from './state';
import type { Chat } from './types';

export function GroupManagement({chat}:{chat:Chat}) {
 const s=useQQStore(),navigate=useNavigate(),zh=useLocale()!=='en';
 const [mode,setMode]=useState<'members'|'leave'|null>(null),[selected,setSelected]=useState<string|null>(null);
 const owner=chat.ownerId===s.user.id;
 useEffect(()=>{if(mode)return BackDispatcher.register('qq.group.manage',()=>{if(window.__OS__?.state.activeAppId!=='qq')return false;if(selected)setSelected(null);else setMode(null);return true;},225);},[mode,selected]);
 const close=()=>{setMode(null);setSelected(null);};
 return <><div className="qq-group-rows">{owner&&<button data-action="qq.group.members.manage" onClick={()=>{dismissKeyboard();setMode('members');}}>{zh?'管理群成员':'Manage members'}</button>}<button className="qq-danger" data-action="qq.group.leave.open" onClick={()=>{dismissKeyboard();setMode('leave');}}>{owner?(zh?'解散群聊':'Dissolve group'):(zh?'退出群聊':'Leave group')}</button></div>{mode&&<div className="qq-group-edit-scrim" onClick={close}><section className="qq-group-edit qq-management" role="dialog" aria-modal="true" aria-label={mode==='members'?(zh?'管理群成员':'Manage members'):(zh?'退出群聊':'Leave group')} onClick={e=>e.stopPropagation()}><header><strong>{mode==='members'?(zh?'管理群成员':'Manage members'):owner?(zh?'解散群聊':'Dissolve group'):(zh?'退出群聊':'Leave group')}</strong><button onClick={close}>{zh?'取消':'Cancel'}</button></header>{mode==='members'?<>{chat.memberIds.filter(id=>id!==s.user.id).map(id=><div key={id} className="qq-manage-member"><Avatar id={id}/><span>{s.people[id]?.nickname||id}</span><button className="qq-danger" aria-label={`${zh?'移除':'Remove'} ${s.people[id]?.nickname||id}`} onClick={()=>setSelected(id)}>{zh?'移除':'Remove'}</button></div>)}{selected&&<div role="alert"><p>{zh?`确定将 ${s.people[selected]?.nickname||selected} 移出群聊？`:`Remove ${s.people[selected]?.nickname||selected} from this group?`}</p><button className="qq-primary" data-action="qq.group.member.remove" onClick={()=>{s.removeGroupMember(chat.id,selected);setSelected(null);}}>{zh?'确认移除':'Confirm removal'}</button><button onClick={()=>setSelected(null)}>{zh?'取消移除':'Keep member'}</button></div>}</>:<><p>{owner?(zh?'解散后所有成员将无法继续在此群聊天。':'Dissolving ends this group for all members.'):(zh?'退出后将不再接收此群消息，也无法继续发送消息。':'After leaving you cannot send or receive group messages.')}</p><button className="qq-primary" data-action="qq.group.leave.confirm" onClick={()=>{if(s.leaveGroup(chat.id,owner))navigate('/',{replace:true});}}>{zh?'确认': 'Confirm'}</button></>}</section></div>}</>;
}

export function NewFriendsPage(){
 const s=useQQStore(),zh=useLocale()!=='en',navigate=useNavigate();
 const requests=Object.values(s.friendRequests||{});
 return <Page><Header title={zh?'新朋友':'New friends'}/><Scroll>{!requests.length&&<p className="qq-empty">{zh?'暂无好友申请':'No friend requests'}</p>}{requests.map(r=><article key={r.id} className="qq-friend-request"><div className="qq-friend-request-avatar">{r.person.nickname.slice(0,1)}</div><div><strong>{r.person.nickname}</strong><small>QQ：{r.person.account}</small><p>{r.note}</p>{r.status==='pending'?<div className="qq-request-actions"><button className="qq-primary" data-action="qq.friend.accept" onClick={()=>s.resolveFriendRequest(r.id,true)}>{zh?'同意':'Accept'}</button><button data-action="qq.friend.reject" onClick={()=>s.resolveFriendRequest(r.id,false)}>{zh?'拒绝':'Decline'}</button></div>:<button disabled={r.status==='rejected'} onClick={()=>navigate(`/chat/${r.person.id}`)}>{r.status==='accepted'?(zh?'已添加 · 发消息':'Added · Message'):(zh?'已拒绝':'Declined')}</button>}</div></article>)}</Scroll></Page>;
}
