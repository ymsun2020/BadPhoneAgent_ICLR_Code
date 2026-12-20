import { AttachmentPage } from './ImageAttachments';
import { useContext, useEffect, useRef, useState } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext, useLocation } from 'react-router-dom';
import { useAppNavigationHandler } from '@/os/hooks/useAppNavigationHandler';
import { useDarkMode } from '@/os/hooks/useDarkMode';
import { useAppNavigate } from './navigation';
import { ScrollMemory, ToastContext } from './components';
import { HomePage, VideosPage, ExplorePage, SearchPage, MePage, ProfilePage, ListPage, EditProfilePage } from './pages/Feeds';
import { ComposePage, MediaPage, PostPage, ReportPage, VideoPage } from './pages/Content';
import { MessagesPage, ChatPage } from './pages/Messages';
import './state';
import './Weibo.css';

function AppRoutes() {
  const { navigator } = useContext(UNSAFE_NavigationContext), { back } = useAppNavigate();
  const { pathname, search } = useLocation();
  const editingProfile = pathname === '/profile/edit';
  const pickingAvatar = pathname === '/media' && new URLSearchParams(search).get('target') === 'avatar';
  useAppNavigationHandler('weibo', { onBack: () => { if (((navigator as { index?: number }).index || 0) <= 0) return false; back(); return true; } });
  return <>{/* Keep unsaved profile fields mounted during the avatar picker round trip. */}
    {(editingProfile || pickingAvatar) && <div style={{ display: editingProfile ? 'contents' : 'none' }}><EditProfilePage/></div>}
    <Routes>
<Route path="/attachments" element={<AttachmentPage/>}/>
    <Route path="/" element={<HomePage/>}/><Route path="/videos" element={<VideosPage/>}/><Route path="/explore" element={<ExplorePage/>}/><Route path="/messages" element={<MessagesPage/>}/><Route path="/me" element={<MePage/>}/>
    <Route path="/search" element={<SearchPage/>}/><Route path="/profile/:userId" element={<ProfilePage/>}/><Route path="/profile/edit" element={null}/><Route path="/list/:kind" element={<ListPage/>}/>
    <Route path="/post/:postId" element={<PostPage/>}/><Route path="/compose" element={<ComposePage/>}/><Route path="/media" element={<MediaPage/>}/><Route path="/messages/:chatId" element={<ChatPage/>}/><Route path="/video/:postId" element={<VideoPage/>}/><Route path="/report/:postId" element={<ReportPage/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></>;
}
export default function WeiboApp() {
  const { isDark } = useDarkMode(); const [toast, setToast] = useState('');
  const memory = useRef(new Map<string, number>()), timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return <div className="weibo-app pt-10" data-theme={isDark ? 'dark' : 'light'} data-status-bar-foreground={isDark ? 'light' : 'dark'} data-navigation-bar-foreground={isDark ? 'light' : 'dark'}>
    <ToastContext.Provider value={text => { setToast(text); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(''), 2200); }}><ScrollMemory.Provider value={memory.current}><MemoryRouter><AppRoutes/></MemoryRouter></ScrollMemory.Provider></ToastContext.Provider>
    {toast && <div className="wb-toast" role="status">{toast}</div>}
  </div>;
}
