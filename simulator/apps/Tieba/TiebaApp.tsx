import React, { useContext } from 'react';
import { MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext, useLocation, useNavigate } from 'react-router-dom';
import { useAppNavigationHandler } from '../../os/hooks/useAppNavigationHandler';
import { HomePage, SearchPage, ForumPage, ForumsPage, MePage, DraftsPage, MessagesPage } from './Browse';
import { ComposerPage, PostPage } from './Posting';
import { useTiebaStore } from './state';
import './Tieba.css';
function NavigationHandler() { const navigate = useNavigate(), location = useLocation(), { navigator } = useContext(UNSAFE_NavigationContext); useAppNavigationHandler('tieba', { onBack: () => { if (((navigator as {
        index?: number;
    }).index ?? 0) > 0) {
        navigate(-1);
        return true;
    } if (location.pathname === '/')
        return false; const parts = location.pathname.split('/'), post = parts[1] === 'post' ? useTiebaStore.getState().posts.find(p => p.id === parts[2]) : null; const parent = post ? `/forum/${post.forumId}` : parts[3] === 'compose' ? `/forum/${parts[2]}` : '/'; navigate(parent, { replace: true }); return true; }, onNavigate: (path, to) => to(path.startsWith('/') ? path : `/${path}`) }); return null; }
export default function TiebaApp() { return <div className="tieba-app" data-status-bar-foreground="dark"><MemoryRouter initialEntries={['/']}><NavigationHandler /><Routes><Route path="/" element={<HomePage />}/><Route path="/search" element={<SearchPage />}/><Route path="/forums" element={<ForumsPage />}/><Route path="/compose" element={<ForumsPage choose/>}/><Route path="/forum/:id" element={<ForumPage />}/><Route path="/forum/:id/compose" element={<ComposerPage />}/><Route path="/post/:id" element={<PostPage />}/><Route path="/me" element={<MePage />}/><Route path="/drafts" element={<DraftsPage />}/><Route path="/messages" element={<MessagesPage />}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></MemoryRouter></div>; }
