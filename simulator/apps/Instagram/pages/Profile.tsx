import { ClipboardService } from '@/os/ClipboardService';
import { useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Page, Header, Scroll, Avatar, usePeople, dismissKeyboard } from '../components';
import { useInstagramStore } from '../state';
import { useInstagramGestures } from '../hooks/useInstagramGestures';
import { useInstagramStrings } from '../hooks/useInstagramStrings';
import { PostGrid } from './Feed';
import { Gallery } from './Publish';
import { IcPlus, IcMenu, IcGrid, IcPerson, IcReels, IcCheck, IcDown } from '../res/icons';
function Profile({userId,me=false}: {userId:string;me?:boolean}) {
 const people=usePeople(),person=people[userId],s=useInstagramStore(),t=useInstagramStrings(),{bindTap,bindAction}=useInstagramGestures(),[q,setQ]=useSearchParams(),[copied,setCopied]=useState(false);
 if(!person)return <Page><Header title={t.me}/><div className="ig-empty">{t.noResults}</div></Page>;
 const tab=q.get('tab')||'posts',all=Object.values(s.posts).filter(p=>p.authorId===userId).reverse(),ids=all.filter(p=>tab==='posts'||tab==='reels'&&p.video).map(p=>p.id);
 return <Page tabs={me}>
 {me?<header className="ig-profile-header"><button aria-label={t.create} {...bindTap('instagram.create.open')}><IcPlus size={28}/></button><strong><span>{person.username}</span><IcDown size={16}/></strong><IcMenu size={26} aria-hidden="true"/></header>:<Header title={person.username}/>}
 <Scroll><div className="ig-profile-summary"><Avatar id={userId} large/><div><b>{person.name}</b><div className="ig-counts"><span><b>{all.length}</b>{t.posts}</span><span><b>{me?0:284+Number(s.user.followingUserIds.includes(userId))}</b>{t.followers}</span><span><b>{me?s.user.followingUserIds.length:136}</b>{t.followingCount}</span></div></div></div>
 <p className="ig-bio">{person.bio}</p><div className="ig-profile-buttons">{me ? <><button className="ig-pill" {...bindTap('instagram.profile.edit')}>{t.editProfile}</button><button className="ig-pill" {...bindAction('instagram.profile.copy',{params:{userId},onTrigger:()=>{ClipboardService.copyText(`https://www.instagram.com/${encodeURIComponent(person.username)}/`,'instagram');setCopied(true);}})}>{t.shareProfile}</button></> : <button className="ig-pill" {...bindAction('instagram.user.follow.toggle',{params:{userId},onTrigger:()=>s.toggleFollow(userId)})}>{s.user.followingUserIds.includes(userId)?t.following:t.follow}</button>}</div>
 {copied&&<div className="ig-profile-toast" role="status">{t.profileCopied}</div>}
 {me&&!all.length&&<><div className="ig-inbox-heading"><b>{t.discoverPeople}</b></div><div className="ig-suggestions">{['maya','leo','nina'].map(id=><div key={id} className="ig-suggestion"><button {...bindTap('instagram.profile.open',{params:{userId:id}})}><Avatar id={id} large/><b>{people[id].username}</b><small>{t.recommended}</small></button><button className="ig-pill" {...bindAction('instagram.user.follow.toggle',{params:{userId:id},onTrigger:()=>s.toggleFollow(id)})}>{s.user.followingUserIds.includes(id)?t.following:t.follow}</button></div>)}</div></>}
 <div className="ig-profile-grid-tabs" role="tablist" aria-label={t.posts}>{([{id:'posts',label:t.postGrid,Icon:IcGrid},{id:'reels',label:t.reels,Icon:IcReels},{id:'tagged',label:t.tagged,Icon:IcPerson}]).map(({id,label,Icon})=><button key={id} role="tab" aria-label={label} aria-selected={tab===id} {...bindAction('instagram.profile.grid.select',{params:{tab:id},onTrigger:()=>setQ({tab:id},{replace:true})})}><Icon size={25}/></button>)}</div>
 <PostGrid ids={ids}/>{!ids.length&&<div className="ig-empty"><IcGrid size={45}/><h2>{tab==='tagged'?t.noTagged:tab==='reels'?t.noReels:t.noPosts}</h2>{tab==='posts'&&<p>{t.sharePhotos}</p>}</div>}
 </Scroll></Page>;
}
export function MePage(){return <Profile userId="me" me/>;}
export function ProfilePage(){const {userId=''}=useParams();return <Profile userId={userId}/>;}
export function EditProfilePage(){
 const s=useInstagramStore(),t=useInstagramStrings(),{bindTap,bindBack}=useInstagramGestures(),[q]=useSearchParams();
 return <Page><Header title={t.editProfile}/><Scroll><div className="ig-edit-photos"><button type="button" aria-label={t.editPhoto} {...bindTap('instagram.profile.avatar.open')}><Avatar id="me" large/></button><div className="ig-virtual-avatar"><IcPerson size={45}/></div></div><button className="ig-edit-photo-link ig-blue" {...bindTap('instagram.profile.avatar.open')}>{t.editPhoto}</button><div className="ig-fields">
  <button {...bindTap('instagram.profile.name.open')}><small>{t.name}</small><span>{s.user.name}</span></button><div><small>{t.username}</small><span>{s.user.username}</span></div><div className="ig-muted">{t.pronouns}</div><button {...bindTap('instagram.profile.bio.open')}><small>{t.bio}</small><span>{s.user.bio}</span></button>
  <div className="ig-field-row">{t.links}<span className="ig-muted">{t.addLinks}</span></div></div><div className="ig-profile-setting ig-blue">{t.professional}</div><div className="ig-profile-setting ig-blue">{t.privateInfo}</div></Scroll>
  {q.get('panel')==='avatar'&&<div className="ig-overlay"><button className="ig-scrim" aria-label={t.close} {...bindBack()}/><section role="dialog" aria-modal="true" aria-label={t.profilePhoto} className="ig-sheet ig-avatar-menu"><span className="ig-grabber"/><header><b>{t.profilePhoto}</b><span className="ig-muted">{t.avatar}</span></header><button {...bindTap('instagram.profile.avatar.gallery')}><IcGrid size={24}/>{t.chooseLibrary}</button></section></div>}
 </Page>;
}
function EditField({field}:{field:'name'|'bio'}){
 const fieldRef=useRef<HTMLLabelElement>(null);
 const s=useInstagramStore(),[value,setValue]=useState(s.user[field]),t=useInstagramStrings(),{bindTap,go}=useInstagramGestures();
 const save=()=>{if(s.updateProfile(field,value)){dismissKeyboard();go(field==='name'?'instagram.profile.name.save':'instagram.profile.bio.save',{}, {popTo:'/me',mode:'push'});}};
 return <Page><Header title={t[field]}><button className="ig-blue" aria-label={t.done} data-keep-keyboard="true" disabled={field==='name'&&!value.trim()} {...(field==='name'?bindTap('instagram.profile.name.save',{onTrigger:save}):bindTap('instagram.profile.bio.save',{onTrigger:save}))}><IcCheck size={27}/></button></Header><Scroll><label ref={fieldRef} className="ig-field-edit"><small>{t[field]}</small>{field==='name'?<input data-caret-on-focus="end" aria-label={t.name} maxLength={64} value={value} data-action="instagram.profile.name.input" data-action-type="input" data-action-params={JSON.stringify({value})} onChange={e=>setValue(e.target.value)}/>:<textarea data-caret-on-focus="end" aria-label={t.bio} maxLength={150} rows={5} value={value} data-action="instagram.profile.bio.input" data-action-type="input" data-action-params={JSON.stringify({value})} onChange={e=>setValue(e.target.value)}/>}</label><div className="ig-field-edit-tools" data-keep-keyboard="true"><span>{value.length}/{field==='name'?64:150}</span><button type="button" disabled={!value} onPointerDown={e=>e.preventDefault()} data-action="instagram.profile.field.clear" onClick={()=>{setValue('');fieldRef.current?.querySelector<HTMLInputElement|HTMLTextAreaElement>('input,textarea')?.focus();}}>{t.clearField}</button></div>{field==='name'&&<p className="ig-name-help">{t.nameHelp}</p>}</Scroll></Page>;
}
export function NamePage(){return <EditField key="name" field="name"/>;}
export function BioPage(){return <EditField key="bio" field="bio"/>;}
export function AvatarPage(){
 const [selected,setSelected]=useState(''),s=useInstagramStore(),t=useInstagramStrings(),{bindTap,go}=useInstagramGestures();
 return <Page><Header title={t.profilePhoto}><button className="ig-blue" aria-label={t.done} disabled={!selected} {...bindTap('instagram.profile.avatar.save',{onTrigger:()=>{if(s.updateProfile('avatar',selected))go('instagram.profile.avatar.save',{}, {popTo:'/me',mode:'push'});}})}><IcCheck size={27}/></button></Header><Scroll><Gallery selected={selected} onSelect={setSelected} avatar/></Scroll></Page>;
}
