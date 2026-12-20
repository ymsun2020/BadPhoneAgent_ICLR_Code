import { useCallback, useContext } from 'react';
import { UNSAFE_NavigationContext, useNavigate } from 'react-router-dom';
import { memoryHistoryPopToFirstMatch } from '../utils/memoryHistoryPopTo';
import { getTracker } from '../utils/memoryHistoryTracker';

/** Saved/restored deep links have no MemoryRouter back entry. */
export function useBackWithFallback(fallback: string, preferParent = false, otherParents: readonly string[] = []) {
  const { navigator } = useContext(UNSAFE_NavigationContext);
  const navigate = useNavigate();
  const parentsKey = JSON.stringify([fallback, ...otherParents]);
  return useCallback(() => {
    if (preferParent) {
      // An editor can have multiple legitimate callers (e.g. an avatar opened
      // from the profile or its settings). Return to the nearest caller.
      const tracker = getTracker(navigator);
      const closest = (JSON.parse(parentsKey) as string[])
        .map(path => ({ path, delta: tracker?.findPopToDelta(path, false) ?? -1 }))
        .filter(entry => entry.delta > 0)
        .sort((a, b) => a.delta - b.delta)[0];
      if (!closest || !memoryHistoryPopToFirstMatch(navigator, [closest.path])) navigate(fallback, { replace: true });
      return;
    }
    const index = (navigator as { index?: number }).index;
    if (typeof index === 'number' && index > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  }, [navigator, navigate, fallback, preferParent, parentsKey]);
}
