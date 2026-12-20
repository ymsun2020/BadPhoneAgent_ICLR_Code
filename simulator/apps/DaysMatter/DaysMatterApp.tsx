import React, { useCallback, useContext, useEffect, useRef } from 'react';
import {
  MemoryRouter,
  Navigate,
  Route,
  Routes,
  UNSAFE_NavigationContext,
  useLocation,
} from 'react-router-dom';
import { dimensToCssVars, themeToCssVars } from '../../os/utils/themeToCssVars';
import { useAppNavigationHandler } from '../../os/hooks/useAppNavigationHandler';
import { HomePage } from './pages/HomePage';
import { AddEventPage } from './pages/AddEventPage';
import { DetailPage } from './pages/DetailPage';
import { EditPage } from './pages/EditPage';
import { useAppNavigate } from './navigation';
import { manifest } from './manifest';
import { colors } from './res/colors';
import { dimens } from './res/dimens';

function DaysMatterNavigationHandler() {
  const location = useLocation();
  const { back } = useAppNavigate();
  const { navigator } = useContext(UNSAFE_NavigationContext);
  const historyIndexRef = useRef(0);

  useEffect(() => {
    const memoryNavigator = navigator as { index?: number };
    if (typeof memoryNavigator.index === 'number') historyIndexRef.current = memoryNavigator.index;
  }, [location, navigator]);

  const handleBackPress = useCallback((): boolean => {
    const memoryNavigator = navigator as { index?: number };
    const index = typeof memoryNavigator.index === 'number' ? memoryNavigator.index : historyIndexRef.current;
    if (index > 0) {
      back();
      return true;
    }
    return false;
  }, [back, navigator]);

  useAppNavigationHandler(manifest.id, {
    onBack: handleBackPress,
    onNavigate: (path, navigateToPath) => {
      try {
        navigateToPath(path.startsWith('/') ? path : `/${path}`);
      } catch {
        /* Ignore malformed external routes. */
      }
    },
  });

  return null;
}

function DaysMatterAppInner() {
  return (
    <>
      <DaysMatterNavigationHandler />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/event/add" element={<AddEventPage />} />
        <Route path="/event/:eventId" element={<DetailPage />} />
        <Route path="/event/:eventId/edit" element={<EditPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function DaysMatterApp() {
  const cssVars = {
    ...themeToCssVars(manifest.theme.colors),
    ...dimensToCssVars(colors, { prefix: '--app-c-' }),
    ...dimensToCssVars(dimens),
  };

  return (
    <div
      className="h-full w-full overflow-hidden bg-(--app-bg) text-(--app-text)"
      style={{ ...cssVars, fontFamily: 'KaiTi, STKaiti, serif' } as React.CSSProperties}
    >
      <MemoryRouter initialEntries={['/']}>
        <DaysMatterAppInner />
      </MemoryRouter>
    </div>
  );
}
