import { AttachmentPage } from './ImageAttachments';
import { useContext, useRef } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext } from 'react-router-dom';
import { useAppNavigationHandler } from '@/os/hooks/useAppNavigationHandler';
import { useAppNavigate } from './navigation';
import { ScrollMemory } from './components';
import { HomePage, PostPage, ReelsPage, ExplorePage } from './pages/Feed';
import { MePage, ProfilePage, EditProfilePage, NamePage, BioPage, AvatarPage } from './pages/Profile';
import { GalleryPage, PreviewPage, CaptionPage } from './pages/Publish';
import { MessagesPage, ChatPage } from './pages/Messages';
import './state';
import './Instagram.css';
import './Native.css';
import { useDarkMode } from '@/os/hooks/useDarkMode';
function AppRoutes() {
 const {navigator} = useContext(UNSAFE_NavigationContext), {back} = useAppNavigate();
 useAppNavigationHandler('instagram', {onBack: () => { if (((navigator as {index?: number}).index || 0) <= 0) return false; back(); return true; }});
 return <Routes>
<Route path="/attachments" element={<AttachmentPage/>}/>
  <Route path="/" element={<HomePage/>}/><Route path="/reels" element={<ReelsPage/>}/><Route path="/explore" element={<ExplorePage/>}/><Route path="/me" element={<MePage/>}/>
  <Route path="/post/:postId" element={<PostPage/>}/><Route path="/profile/:userId" element={<ProfilePage/>}/>
  <Route path="/messages" element={<MessagesPage/>}/><Route path="/messages/:chatId" element={<ChatPage/>}/>
  <Route path="/create" element={<GalleryPage/>}/><Route path="/create/edit" element={<PreviewPage/>}/><Route path="/create/caption" element={<CaptionPage/>}/>
  <Route path="/me/edit" element={<EditProfilePage/>}/><Route path="/me/edit/name" element={<NamePage/>}/><Route path="/me/edit/bio" element={<BioPage/>}/><Route path="/me/edit/photo" element={<AvatarPage/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>;
}
export default function InstagramApp() { const memory = useRef(new Map<string, number>()), {isDark}=useDarkMode(); return <div className="instagram-app" data-theme={isDark ? 'dark' : 'light'}><ScrollMemory.Provider value={memory.current}><MemoryRouter><AppRoutes/></MemoryRouter></ScrollMemory.Provider></div>; }
