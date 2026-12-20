import { useCallback, useContext } from 'react';
import { UNSAFE_NavigationContext, useLocation, useNavigate } from 'react-router-dom';
import { getTracker } from '../utils/memoryHistoryTracker';

/** Leave a completed modal flow, including receipts opened from a deep link. */
export function useDismissPanels() {
  const { navigator } = useContext(UNSAFE_NavigationContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return useCallback(() => {
    const tracker = getTracker(navigator);
    if (tracker) {
      for (let i = tracker.index - 1; i >= 0; i--) {
        const entry = tracker.stack[i];
        if (entry?.pathname === pathname && !new URLSearchParams(entry.search).has('panel')) {
          navigate(i - tracker.index);
          return;
        }
      }
    }
    navigate(pathname, { replace: true });
  }, [navigator, pathname, navigate]);
}
