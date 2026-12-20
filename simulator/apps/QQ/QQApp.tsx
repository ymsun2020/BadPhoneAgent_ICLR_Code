import {useDismissPanels} from '@/os/hooks/useDismissPanels';
import { AttachmentPage } from './ImageAttachments';
import {useContext,useEffect,useRef} from 'react';
import {MemoryRouter,Navigate,Route,Routes,UNSAFE_NavigationContext,useLocation} from 'react-router-dom';
import {useAppNavigationHandler} from '@/os/hooks/useAppNavigationHandler';
import {useDarkMode} from '@/os/hooks/useDarkMode';
import {useAppNavigate} from './navigation';
import {ScrollMemory} from './components';
import {MessagesPage, GroupsPage, ChatPage, ContactsPage, DynamicsPage, SearchPage, ChannelsPage, ServicePage} from './pages/Main';
import {SpacePage, UserSpacePage, PostPage, CreatePage} from './pages/Space';
import {MePage, EditProfilePage, NicknamePage, SignaturePage, AvatarPage} from './pages/Profile';
import {useQQStore} from './state';
import {CreateGroupPage,GroupInfoPage} from './groups';
import { NewFriendsPage } from './Management';
import './QQ.css';
import './Profile.css';
import './Native.css';
function AppRoutes() {
 const dismissPanels=useDismissPanels();
 const {navigator}=useContext(UNSAFE_NavigationContext),{back}=useAppNavigate(),location=useLocation();
 useAppNavigationHandler('qq',{onBack:()=>{if(new URLSearchParams(location.search).get('panel')==='reported'){dismissPanels();return true;}const index=(navigator as {index?:number}).index||0;if(index<=0)return false;back();return true;}});
 return <Routes>
<Route path="/attachments" element={<AttachmentPage/>}/>
<Route path="/" element={<MessagesPage/>}/>
<Route path="/groups" element={<GroupsPage/>}/>
<Route path="/groups/new" element={<CreateGroupPage/>}/>
<Route path="/groups/:chatId" element={<GroupInfoPage/>}/>
<Route path="/chat/:chatId" element={<ChatPage/>}/>
<Route path="/new-friends" element={<NewFriendsPage/>}/>
<Route path="/contacts" element={<ContactsPage/>}/>
<Route path="/channels" element={<ChannelsPage/>}/>
<Route path="/service" element={<ServicePage/>}/>
<Route path="/dynamics" element={<DynamicsPage/>}/>
<Route path="/space" element={<SpacePage/>}/>
<Route path="/space/:userId" element={<UserSpacePage/>}/>
<Route path="/post/:postId" element={<PostPage/>}/>
<Route path="/create" element={<CreatePage/>}/>
<Route path="/search" element={<SearchPage/>}/>
<Route path="/me" element={<MePage/>}/>
<Route path="/me/edit" element={<EditProfilePage/>}/>
<Route path="/me/edit/nickname" element={<NicknamePage/>}/>
<Route path="/me/edit/signature" element={<SignaturePage/>}/>
<Route path="/me/edit/avatar" element={<AvatarPage/>}/>
 <Route path="*" element={<Navigate to="/" replace/>}/></Routes>;
}
export default function QQApp() {const memory=useRef(new Map<string,number>()),{isDark}=useDarkMode();useEffect(()=>{useQQStore.getState().ensureGroupChats();},[]);return <div className="qq-app" data-theme={isDark?'dark':'light'}><ScrollMemory.Provider value={memory.current}><MemoryRouter><AppRoutes/></MemoryRouter></ScrollMemory.Provider></div>;}
