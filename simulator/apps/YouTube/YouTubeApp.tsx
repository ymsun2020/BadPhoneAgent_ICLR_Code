import { AttachmentPage } from './ImageAttachments';
import { useContext, useRef, useState } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext } from 'react-router-dom';
import { useAppNavigationHandler } from '@/os/hooks/useAppNavigationHandler';
import { useAppNavigate } from './navigation';
import { Session, MiniPlayer } from './components';
import type { Playback } from './components';
import { HomePage, SearchPage, ChannelPage, SubscriptionsPage, ShortsPage, CreatePage } from './pages/Browse';
import { WatchPage } from './pages/Watch';
import { MePage, EditChannelPage, DescriptionPage, NamePage, AvatarPage } from './pages/Profile';
import './state';
import './YouTube.css';
function AppRoutes(){
 const {navigator}=useContext(UNSAFE_NavigationContext),{back}=useAppNavigate();
 useAppNavigationHandler('youtube',{onBack:()=>{if(((navigator as {index?:number}).index||0)<=0)return false;back();return true;}});
 return <><Routes>
<Route path="/attachments" element={<AttachmentPage/>}/>
 <Route path="/" element={<HomePage/>}/><Route path="/search" element={<SearchPage/>}/><Route path="/subscriptions" element={<SubscriptionsPage/>}/><Route path="/shorts" element={<ShortsPage/>}/><Route path="/create" element={<CreatePage/>}/>
 <Route path="/channel/:channelId" element={<ChannelPage/>}/><Route path="/watch/:videoId" element={<WatchPage/>}/>
 <Route path="/me" element={<MePage/>}/><Route path="/me/edit" element={<EditChannelPage/>}/><Route path="/me/edit/name" element={<NamePage/>}/><Route path="/me/edit/description" element={<DescriptionPage/>}/><Route path="/me/edit/avatar" element={<AvatarPage/>}/>
 <Route path="*" element={<Navigate to="/" replace/>}/></Routes><MiniPlayer/></>;
}
export default function YouTubeApp(){
 const [playback,setPlayback]=useState<Playback>({id:'',position:0,paused:true}),scroll=useRef(new Map<string,number>());
 return <div className="youtube-app"><Session.Provider value={{playback,setPlayback,scroll:scroll.current}}><MemoryRouter><AppRoutes/></MemoryRouter></Session.Provider></div>;
}
