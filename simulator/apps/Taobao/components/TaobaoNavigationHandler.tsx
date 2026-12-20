import { useCallback, useContext, useEffect, useRef } from 'react';
import { useLocation, useNavigate, UNSAFE_NavigationContext } from 'react-router-dom';
import { useAppNavigationHandler } from '@/os/hooks/useAppNavigationHandler';
import { manifest } from '../manifest';
import { useAppNavigate } from '../navigation';

export function TaobaoNavigationHandler() {
  const location = useLocation();
  const { back } = useAppNavigate();
  const navigate = useNavigate();
  const { navigator } = useContext(UNSAFE_NavigationContext);
  const historyIndexRef = useRef(0);

  useEffect(() => {
    const memoryNavigator = navigator as { index?: number };
    if (typeof memoryNavigator.index === 'number') {
      historyIndexRef.current = memoryNavigator.index;
    }
  }, [location, navigator]);

  const handleBackPress = useCallback((): boolean => {
    const memoryNavigator = navigator as { index?: number };
    const currentIndex =
      typeof memoryNavigator.index === 'number'
        ? memoryNavigator.index
        : historyIndexRef.current;

    if (currentIndex > 0) {
      back();
      return true;
    }

    if (location.pathname !== '/') {
      const path = location.pathname;
      const parent = path === '/profile/nickname' ? '/profile/edit'
        : path === '/profile/edit' ? '/profile'
        : path === '/profile' ? '/me'
        : path.startsWith('/chat/') ? '/messages'
        : path.endsWith('/questions/ask') ? path.replace(/\/ask$/, '')
        : path.endsWith('/questions') ? path.replace(/\/questions$/, '') : '/';
      navigate(parent, { replace: true });
      return true;
    }

    return false;
  }, [back, navigate, location.pathname, navigator]);

  useAppNavigationHandler(manifest.id, {
    onBack: handleBackPress,
    onNavigate: (path, navigateToPath) => {
      navigateToPath(path.startsWith('/') ? path : `/${path}`);
    },
  });

  return null;
}
