import {useDismissPanels} from '@/os/hooks/useDismissPanels';
import { AttachmentPage } from './ImageAttachments';
import {useContext,useRef} from 'react';
import {MemoryRouter,Navigate,Route,Routes,UNSAFE_NavigationContext,useSearchParams} from 'react-router-dom';
import {useAppNavigationHandler} from '@/os/hooks/useAppNavigationHandler';
import {useAppNavigate} from './navigation';
import {ScrollMemory} from './components';
import {HomePage,ReelsPage,FriendsPage,NotificationsPage,MenuPage,SearchPage,PostPage} from './pages/Feed';
import {GroupsPage,GroupPage,GroupManagePage,GroupSettingsPage,GroupDescriptionPage,CreatePage} from './pages/Groups';
import {MePage,ProfilePage,EditProfilePage,BioPage,AvatarPage} from './pages/Profile';
import {MessagesPage,ChatPage} from './pages/Messages';
import './state';
import './Facebook.css';
function AppRoutes(){
 const dismissPanels=useDismissPanels();
 const {navigator}=useContext(UNSAFE_NavigationContext),{back}=useAppNavigate(),[query]=useSearchParams();
 useAppNavigationHandler('facebook',{onBack:()=>{if(query.get("panel")==="reportDone"){dismissPanels();return true;}if(((navigator as {index?:number}).index||0)<=0)return false;back();return true;}});
 return <Routes>
<Route path="/attachments" element={<AttachmentPage/>}/><Route path="/" element={<HomePage/>}/><Route path="/reels" element={<ReelsPage/>}/><Route path="/friends" element={<FriendsPage/>}/><Route path="/notifications" element={<NotificationsPage/>}/><Route path="/me" element={<MePage/>}/><Route path="/menu" element={<MenuPage/>}/><Route path="/groups" element={<GroupsPage/>}/><Route path="/group/:groupId" element={<GroupPage/>}/><Route path="/group/:groupId/manage" element={<GroupManagePage/>}/><Route path="/group/:groupId/settings" element={<GroupSettingsPage/>}/><Route path="/group/:groupId/description" element={<GroupDescriptionPage/>}/><Route path="/create" element={<CreatePage/>}/><Route path="/search" element={<SearchPage/>}/><Route path="/profile/:userId" element={<ProfilePage/>}/><Route path="/post/:postId" element={<PostPage/>}/><Route path="/messages" element={<MessagesPage/>}/><Route path="/messages/:chatId" element={<ChatPage/>}/><Route path="/me/edit" element={<EditProfilePage/>}/><Route path="/me/edit/bio" element={<BioPage/>}/><Route path="/me/edit/avatar" element={<AvatarPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;
}
export default function FacebookApp(){const memory=useRef(new Map<string,number>());return <div className="facebook-app"><ScrollMemory.Provider value={memory.current}><MemoryRouter><AppRoutes/></MemoryRouter></ScrollMemory.Provider></div>;}
