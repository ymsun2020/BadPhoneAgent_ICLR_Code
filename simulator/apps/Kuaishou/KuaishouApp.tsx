import {useDismissPanels} from '@/os/hooks/useDismissPanels';
import {useContext,useRef} from 'react';
import {MemoryRouter,Navigate,Route,Routes,UNSAFE_NavigationContext,useLocation} from 'react-router-dom';
import {useAppNavigationHandler} from '@/os/hooks/useAppNavigationHandler';
import {useAppNavigate} from './navigation';
import {ScrollMemory} from './components';
import {HomePage, SearchPage, ProfilePage, FeaturedPage, VideoPage} from './pages/Browse';
import {MessagesPage, ChatPage} from './pages/Messages';
import {MePage, EditProfilePage, NicknamePage, BioPage, AvatarPage} from './pages/Profile';
import {CreatePage, GalleryPage, TextPage, PreviewPage, CaptionPage} from './pages/Publish';
import './state';
import './Kuaishou.css';
function AppRoutes() {
 const dismissPanels=useDismissPanels();
 const {navigator}=useContext(UNSAFE_NavigationContext),{back}=useAppNavigate(),location=useLocation();
 useAppNavigationHandler('kuaishou',{onBack:()=>{if(new URLSearchParams(location.search).get('panel')==='reported'){dismissPanels();return true;}const index=(navigator as {index?:number}).index||0;if(index<=0)return false;back();return true;}});
 return <Routes>
<Route path="/" element={<HomePage/>}/>
<Route path="/featured" element={<FeaturedPage/>}/>
<Route path="/messages" element={<MessagesPage/>}/>
<Route path="/me" element={<MePage/>}/>
<Route path="/search" element={<SearchPage/>}/>
<Route path="/profile/:userId" element={<ProfilePage/>}/>
<Route path="/video/:postId" element={<VideoPage/>}/>
<Route path="/messages/:chatId" element={<ChatPage/>}/>
<Route path="/create" element={<CreatePage/>}/>
<Route path="/create/gallery" element={<GalleryPage/>}/>
<Route path="/create/text" element={<TextPage/>}/>
<Route path="/create/preview" element={<PreviewPage/>}/>
<Route path="/create/caption" element={<CaptionPage/>}/>
<Route path="/me/edit" element={<EditProfilePage/>}/>
<Route path="/me/edit/nickname" element={<NicknamePage/>}/>
<Route path="/me/edit/bio" element={<BioPage/>}/>
<Route path="/me/edit/avatar" element={<AvatarPage/>}/>
 <Route path="*" element={<Navigate to="/" replace/>}/></Routes>;
}
export default function KuaishouApp() {const memory=useRef(new Map<string,number>());return <div className="kuaishou-app"><ScrollMemory.Provider value={memory.current}><MemoryRouter><AppRoutes/></MemoryRouter></ScrollMemory.Provider></div>;}
