import { useMediaItems } from '@/os/hooks/useMediaItems';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Page, Header, Scroll, Avatar, SearchButton, dismissKeyboard } from '../components';
import { useYouTubeStore } from '../state';
import { useYouTubeGestures } from '../hooks/useYouTubeGestures';
import { useYouTubeStrings } from '../hooks/useYouTubeStrings';
import { Photo } from '../media';
import { VideoCard } from './Browse';
import { IcEdit,IcCamera,IcPhone,IcImage,IcPerson,IcNext,IcHistory,IcLike,IcSave } from '../res/icons';
export function MePage(){
 const s=useYouTubeStore(),t=useYouTubeStrings(),{bindTap}=useYouTubeGestures(),[q]=useSearchParams(),list=q.get('list'),ids=list==='liked'?s.user.likedVideoIds:list==='saved'?s.user.savedVideoIds:s.historyVideoIds;
 return <Page tabs><Header noBack><span className="yt-spacer"/><SearchButton/></Header><Scroll><div className="yt-channel-heading"><Avatar id="me" large/><div><h1>{s.user.name}</h1><p>@{s.user.handle}</p></div></div><div className="yt-channel-buttons"><button className="yt-pill light" {...bindTap('youtube.channel.open',{params:{channelId:'me'}})}>{t.viewChannel}</button></div>
 <h2 className="yt-section-title">{t.library}</h2><div className="yt-library-links"><button {...bindTap('youtube.me.list.switch',{params:{list:'history'}})}><IcHistory/>{t.history}<IcNext/></button><button {...bindTap('youtube.me.list.switch',{params:{list:'liked'}})}><IcLike/>{t.likedVideos}<span>{s.user.likedVideoIds.length}</span></button><button {...bindTap('youtube.me.list.switch',{params:{list:'saved'}})}><IcSave/>{t.watchLater}<span>{s.user.savedVideoIds.length}</span></button></div>
 <h2 className="yt-section-title">{list==='liked'?t.likedVideos:list==='saved'?t.watchLater:t.history}</h2>{ids.map(id=><VideoCard id={id} key={id} compact/>)}{!ids.length&&<p className="yt-empty">{t.noContent}</p>}</Scroll></Page>;
}
export function EditChannelPage(){
 const s=useYouTubeStore(),t=useYouTubeStrings(),{bindTap}=useYouTubeGestures();
 return <Page tabs><Header title={t.editChannel}/><Scroll><div className="yt-edit-banner"><Photo path={s.user.banner}/><button aria-label={t.avatar} {...bindTap('youtube.profile.avatar.open')}><Avatar id="me" large/><IcCamera size={28}/></button></div><div className="yt-edit-fields"><button {...bindTap('youtube.profile.name.open')}><span><small>{t.name}</small><p>{s.user.name}</p></span><IcEdit/></button><div><small>{t.handle}</small><p>@{s.user.handle}</p></div><div><small>{t.pronouns}</small><p>{t.pronounsHint}</p></div><div><small>{t.channelUrl}</small><p>https://www.youtube.com/@{s.user.handle}</p></div><button {...bindTap('youtube.profile.description.open')}><span><small>{t.description}</small><p>{s.user.description||t.addDescription}</p></span><IcEdit/></button></div><p className="yt-profile-note">{t.profileNotice}</p></Scroll></Page>;
}
export function DescriptionPage(){
 const s=useYouTubeStore(),[value,setValue]=useState(s.user.description),t=useYouTubeStrings(),{bindTap,go}=useYouTubeGestures();
 return <Page><Header title={t.description}><button className="yt-pill light" disabled={value===s.user.description} data-keep-keyboard="true" {...bindTap('youtube.profile.description.save',{onTrigger:()=>{if(s.updateProfile('description',value)){dismissKeyboard();go('youtube.profile.description.save',{}, {popTo:'/me/edit',mode:'replace'});}}})}>{t.save}</button></Header><textarea autoFocus data-caret-on-focus="end" className="yt-description-editor" aria-label={t.description} maxLength={1000} value={value} data-action="youtube.profile.description.input" data-action-type="input" onChange={e=>setValue(e.target.value)}/></Page>;
}
export function NamePage(){
 const s=useYouTubeStore(),[value,setValue]=useState(s.user.name),t=useYouTubeStrings(),{bindTap,go}=useYouTubeGestures();
 return <Page><Header title={t.name}><button className="yt-pill light" disabled={!value.trim()||value.trim()===s.user.name} data-keep-keyboard="true" {...bindTap('youtube.profile.name.save',{onTrigger:()=>{if(s.updateProfile('name',value)){dismissKeyboard();go('youtube.profile.name.save',{}, {popTo:'/me/edit',mode:'replace'});}}})}>{t.save}</button></Header><textarea autoFocus data-caret-on-focus="end" className="yt-name-editor" aria-label={t.name} maxLength={100} value={value} data-action="youtube.profile.name.input" data-action-type="input" onChange={e=>setValue(e.target.value)}/></Page>;
}
export function AvatarPage(){
 const [q]=useSearchParams(),panel=q.get('panel'),path=q.get('path')||'',items=useMediaItems('image'),s=useYouTubeStore(),t=useYouTubeStrings(),{bindTap,go}=useYouTubeGestures(),valid=items.some(i=>i.path===path);
 return <Page><Header title={t.avatar}>{panel==='preview'&&<button className="yt-pill light" disabled={!valid} {...bindTap('youtube.profile.avatar.save',{onTrigger:()=>{if(s.updateProfile('avatar',path))go('youtube.profile.avatar.save',{}, {popTo:'/me/edit',mode:'replace'});}})}>{t.save}</button>}</Header><Scroll>
 {!panel?<><div className="yt-photo-source-tabs"><span className="selected"><IcPhone/>{t.devicePhotos}</span><span><IcPerson/>{t.googlePhotos}</span></div><button className="yt-gallery-entry" {...bindTap('youtube.profile.avatar.gallery')}><IcImage size={35}/>{t.gallery}</button></>:panel==='gallery'?<><h2 className="yt-section-title">{t.recent}</h2><div className="yt-gallery">{items.map(item=><button key={item.path} aria-label={item.name} {...bindTap('youtube.profile.avatar.preview',{params:{path:item.path}})}><Photo path={item.path} alt={item.name}/></button>)}</div>{!items.length&&<p className="yt-empty">{t.noPhotos}</p>}</>:valid?<div className="yt-avatar-confirm"><Photo path={path}/><p>{t.preview}</p></div>:<p className="yt-empty">{t.noPhotos}</p>}
 </Scroll></Page>;
}
