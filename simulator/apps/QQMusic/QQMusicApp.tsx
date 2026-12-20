import React, { useContext, useEffect } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext, useLocation, useNavigate } from 'react-router-dom';
import { useAppNavigationHandler } from '../../os/hooks/useAppNavigationHandler';
import { useQQMusicStore } from './state';
import { HomePage, SearchPage, LibraryPage, PlaylistPage, DiscoverPage } from './BrowsePages';
import { PlayerPage, CommentsPage, SongActionsPage } from './PlayerPages';
import { MePage, ProfilePage, ProfileEditPage, NicknamePage, SettingsPage } from './ProfilePages';
import { AudioEngine } from './AudioEngine';
import './QQMusic.css';

function NavigationHandler() {
  const navigate = useNavigate(), location = useLocation(), { navigator } = useContext(UNSAFE_NavigationContext);
  useAppNavigationHandler('qqmusic', {
    onBack: () => {
      if (((navigator as { index?: number }).index ?? 0) > 0) { navigate(-1); return true; }
      if (location.pathname === '/') return false;
      const path = location.pathname;
      const parent = path === '/profile/nickname' ? '/profile/edit' : path === '/profile/edit' ? '/profile' : path === '/profile' ? '/me' : path.endsWith('/comments') || path.endsWith('/actions') ? `/player/${path.split('/')[2]}` : '/';
      navigate(parent, { replace: true }); return true;
    },
    onNavigate: (path, to) => to(path.startsWith('/') ? path : `/${path}`),
  });

  return null;
}

export default function QQMusicApp() {
  const theme = useQQMusicStore(s => s.theme);
  return <div className={`qqmusic-app ${theme === 'dark' ? 'qm-dark' : ''}`} data-status-bar-foreground={theme === 'dark' ? 'light' : 'dark'}><MemoryRouter initialEntries={['/']}><AudioEngine/><NavigationHandler/><Routes><Route path="/" element={<HomePage/>}/><Route path="/search" element={<SearchPage/>}/><Route path="/player/:id" element={<PlayerPage/>}/><Route path="/song/:id/comments" element={<CommentsPage/>}/><Route path="/song/:id/actions" element={<SongActionsPage/>}/><Route path="/me" element={<MePage/>}/><Route path="/profile" element={<ProfilePage/>}/><Route path="/profile/edit" element={<ProfileEditPage/>}/><Route path="/profile/nickname" element={<NicknamePage/>}/><Route path="/library" element={<LibraryPage/>}/><Route path="/playlist/:id" element={<PlaylistPage/>}/><Route path="/settings" element={<SettingsPage/>}/><Route path="/discover/:kind" element={<DiscoverPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></MemoryRouter></div>;
}
