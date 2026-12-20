import { EditBioPage } from './pages/EditBioPage';
import { MePage } from './pages/MePage';
import { EditProfilePage } from './pages/EditProfilePage';
import { EditNamePage } from './pages/EditNamePage';
import { AvatarPickerPage } from './pages/AvatarPickerPage';
import './pages/ProfileEdit.css';
import { useContext, useEffect, useRef, useState } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext } from 'react-router-dom';
import { useAppNavigationHandler } from '@/os/hooks/useAppNavigationHandler';
import { useAppNavigate } from './navigation';
import { ScrollMemory, ToastContext, type ToastKey } from './components';
import { useDouyinStrings } from './hooks/useDouyinStrings';
import { HomePage, FriendsPage, VideoPage } from './pages/Video';
import { LivePreviewPage, LiveRoomPage } from './pages/Live';
import { SearchPage, ProfilePage, FollowingPage } from './pages/Discover';
import { MessagesPage, ChatPage } from './pages/Messages';
import { ChatMediaPage, MessageImagePage } from './pages/ChatMedia';
import { CommentMediaPage, CommentImagePage } from './pages/CommentMedia';
import { CreateWorkPage, WorkGalleryPage, WorkPreviewPage, WorkCaptionPage } from './pages/Publish';
import './state';
import './Douyin.css';
function AppRoutes() {
  const { navigator } = useContext(UNSAFE_NavigationContext), { back } = useAppNavigate();
  useAppNavigationHandler('douyin', { onBack: () => { if (((navigator as { index?: number }).index || 0) <= 0) return false; back(); return true; } });
  return <Routes>
    <Route path="/create" element={<CreateWorkPage/>}/><Route path="/create/album" element={<WorkGalleryPage/>}/><Route path="/create/preview" element={<WorkPreviewPage/>}/><Route path="/create/caption" element={<WorkCaptionPage/>}/>
    <Route path="/me/edit" element={<EditProfilePage/>}/><Route path="/me/avatar" element={<AvatarPickerPage/>}/><Route path="/me/edit/bio" element={<EditBioPage/>}/><Route path="/me/edit/name" element={<EditNamePage/>}/>
    <Route path="/" element={<HomePage/>}/><Route path="/friends" element={<FriendsPage/>}/><Route path="/video/:videoId" element={<VideoPage/>}/>
    <Route path="/live" element={<LivePreviewPage/>}/><Route path="/live/:roomId" element={<LiveRoomPage/>}/>
    <Route path="/search" element={<SearchPage/>}/><Route path="/me" element={<MePage/>}/><Route path="/following" element={<FollowingPage/>}/>
    <Route path="/profile/:userId" element={<ProfilePage/>}/><Route path="/messages" element={<MessagesPage/>}/><Route path="/messages/:userId" element={<ChatPage/>}/>
    <Route path="/messages/:userId/media" element={<ChatMediaPage/>}/><Route path="/messages/:userId/image/:messageId" element={<MessageImagePage/>}/>
    <Route path="/comments/:videoId/media" element={<CommentMediaPage/>}/><Route path="/comments/:videoId/image/:commentId" element={<CommentImagePage/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
export default function DouyinApp() {
  const memory = useRef(new Map<string, number>()), timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [toast, setToast] = useState<ToastKey | ''>('');
  const t = useDouyinStrings();
  useEffect(() => () => clearTimeout(timer.current), []);
  return <div className="douyin-app">
    <ToastContext.Provider value={text => { setToast(text); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(''), 1800); }}>
      <ScrollMemory.Provider value={memory.current}><MemoryRouter><AppRoutes/></MemoryRouter></ScrollMemory.Provider>
    </ToastContext.Provider>
    {toast && <div className="dy-toast" role="status">{t[toast]}</div>}
  </div>;
}
