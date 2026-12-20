import React, { useCallback, useContext, useEffect, useRef } from 'react';
import {
  MemoryRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  UNSAFE_NavigationContext,
} from 'react-router-dom';
import { dimensToCssVars, themeToCssVars } from '../../os/utils/themeToCssVars';
import { useAppNavigationHandler } from '../../os/hooks/useAppNavigationHandler';
import { manifest } from './manifest';
import { colors } from './res/colors';
import { dimens } from './res/dimens';
import { useAppNavigate } from './navigation';
import { InboxPage } from './pages/InboxPage';
import { MessagePage } from './pages/MessagePage';
import { ComposePage } from './pages/ComposePage';
import { SearchPage } from './pages/SearchPage';

function GmailNavigationHandler() {
  const location = useLocation();
  const { back } = useAppNavigate();
  const { navigator } = useContext(UNSAFE_NavigationContext);
  const historyIndexRef = useRef(0);

  useEffect(() => {
    const mn = navigator as { index?: number };
    if (typeof mn.index === 'number') historyIndexRef.current = mn.index;
  }, [location, navigator]);

  const handleBackPress = useCallback((): boolean => {
    const mn = navigator as { index?: number };
    const idx = typeof mn.index === 'number' ? mn.index : historyIndexRef.current;
    if (idx > 0) {
      back();
      return true;
    }
    return false; // 已在根,交回 OS(退出 App)
  }, [back, navigator]);

  useAppNavigationHandler(manifest.id, {
    onBack: handleBackPress,
    onNavigate: (path, navigateToPath) => {
      try {
        navigateToPath(path.startsWith('/') ? path : `/${path}`);
      } catch {
        /* ignore invalid path */
      }
    },
  });

  return null;
}

function GmailAppInner() {
  return (
    <>
      <GmailNavigationHandler />
      <Routes>
        <Route path="/" element={<InboxPage />} />
        <Route path="/message/:id" element={<MessagePage />} />
        <Route path="/compose" element={<ComposePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function GmailApp() {
  const cssVars = {
    ...themeToCssVars(manifest.theme.colors),
    ...dimensToCssVars(colors, { prefix: '--app-c-' }),
    ...dimensToCssVars(dimens),
  };
  return (
    <div
      className="h-full w-full overflow-hidden bg-(--app-bg)"
      style={cssVars as React.CSSProperties}
    >
      <MemoryRouter initialEntries={['/']}>
        <GmailAppInner />
      </MemoryRouter>
    </div>
  );
}
