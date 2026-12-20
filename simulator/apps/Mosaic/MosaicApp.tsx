import React, {useCallback, useContext, useEffect, useRef} from 'react';
import {MemoryRouter, Navigate, Route, Routes, UNSAFE_NavigationContext, useLocation} from 'react-router-dom';
import {useAppNavigationHandler} from '../../os/hooks/useAppNavigationHandler';
import {dimensToCssVars, themeToCssVars} from '../../os/utils/themeToCssVars';
import {useAppNavigate} from './navigation';
import {manifest} from './manifest';
import {
  ComposePage,
  ConversationPage,
  EditProfilePage,
  FeedPage,
  MessagesPage,
  PostPage,
  ProfilePage,
  ReportPage,
  SearchPage,
} from './pages';
import {colors} from './res/colors';
import {dimens} from './res/dimens';
import './state';

function MosaicNavigationHandler() {
  const location = useLocation();
  const {back} = useAppNavigate();
  const {navigator} = useContext(UNSAFE_NavigationContext);
  const historyIndexRef = useRef(0);
  useEffect(() => {
    const memoryNavigator = navigator as {index?: number};
    if (typeof memoryNavigator.index === 'number') historyIndexRef.current = memoryNavigator.index;
  }, [location, navigator]);
  const handleBack = useCallback(() => {
    const memoryNavigator = navigator as {index?: number};
    const index = typeof memoryNavigator.index === 'number' ? memoryNavigator.index : historyIndexRef.current;
    if (index <= 0) return false;
    back();
    return true;
  }, [back, navigator]);
  useAppNavigationHandler(manifest.id, {
    onBack: handleBack,
    onNavigate: (path, navigate) => navigate(path.startsWith('/') ? path : `/${path}`),
  });
  return null;
}

function MosaicRoutes() {
  return (
    <>
      <MosaicNavigationHandler />
      <Routes>
        <Route path="/" element={<FeedPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/compose" element={<ComposePage />} />
        <Route path="/post/:postId" element={<PostPage />} />
        <Route path="/post/:postId/report" element={<ReportPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/messages/:conversationId" element={<ConversationPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/edit" element={<EditProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function MosaicApp() {
  const cssVars = {
    ...themeToCssVars(manifest.theme.colors),
    ...dimensToCssVars(colors, {prefix: '--app-c-'}),
    ...dimensToCssVars(dimens),
  };
  return (
    <div className="h-full w-full overflow-hidden bg-(--app-c-paper) pt-10 text-(--app-c-ink)" style={cssVars as React.CSSProperties} data-status-bar-foreground="dark">
      <MemoryRouter initialEntries={['/']}>
        <MosaicRoutes />
      </MemoryRouter>
    </div>
  );
}
