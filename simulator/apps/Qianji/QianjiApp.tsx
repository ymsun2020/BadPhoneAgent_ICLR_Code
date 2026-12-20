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
import { AddBillPage } from './pages/AddBillPage';
import { AssetsPage } from './pages/AssetsPage';
import { BillDetailPage } from './pages/BillDetailPage';
import { CalendarPage } from './pages/CalendarPage';
import { EditBillPage } from './pages/EditBillPage';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';
import { SettingsPage } from './pages/SettingsPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { useAppNavigate } from './navigation';
import { manifest } from './manifest';
import { colors } from './res/colors';
import { dimens } from './res/dimens';

function QianjiNavigationHandler() {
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

function QianjiAppInner() {
  return (
    <>
      <QianjiNavigationHandler />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/bill/add" element={<AddBillPage />} />
        <Route path="/bill/:billId" element={<BillDetailPage />} />
        <Route path="/bill/:billId/edit" element={<EditBillPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function QianjiApp() {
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
        <QianjiAppInner />
      </MemoryRouter>
    </div>
  );
}
