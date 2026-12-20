import { useDismissPanels } from '@/os/hooks/useDismissPanels';
import type React from 'react';
import { useLocation } from 'react-router-dom';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useTriggerGestures } from '../../../os/hooks/useTriggerGestures';
import type { TransitionId } from '../navigation.declaration';
import { useAppNavigate } from '../navigation';

type GestureId = TransitionId | 'system.back';

export function useKuaishouGestures() {
  const dismissPanels = useDismissPanels();
  const reportDone = new URLSearchParams(useLocation().search).get('panel') === 'reported';
  const {go, back: routeBack} = useAppNavigate();
  const {pathname} = useLocation();
  const parents: Record<string, string> = { '/create': '/', '/create/gallery': '/create', '/create/text': '/create', '/create/preview': '/create', '/create/caption': '/create/preview', '/me/edit': '/me', '/me/edit/nickname': '/me/edit', '/me/edit/bio': '/me/edit', '/me/avatar': '/me/edit' };
  const backWithFallback = useBackWithFallback(parents[pathname] || (pathname.startsWith('/messages/') ? '/messages' : '/'));
  const back = (steps = 1) => steps > 1 ? routeBack(steps) : backWithFallback();
  const {bindTap, bindLongPress, bindDoubleTap} = useTriggerGestures<GestureId>({
    execute: (id, params) => {
      if (id === 'system.back') return;
      go(id, params);
    },
  });

  const bindBack = <T extends HTMLElement>(options?: {steps?: number; onTrigger?: () => void}) => {
    const binding = bindTap<T>('system.back', {
      params: {steps: options?.steps ?? 1},
      onTrigger: options?.onTrigger,
    });
    return {...binding, 'data-trigger-type': 'back' as const, onClick: () => {
      (document.activeElement as HTMLElement | null)?.blur(); KeyboardService.hide();
      if (options?.onTrigger) options.onTrigger(); else if (reportDone) dismissPanels(); else back(options?.steps ?? 1);
    }};
  };

  type ActionOptions<T extends HTMLElement> = {
    params?: Record<string, string | number | boolean>;
    onTrigger: () => void;
    beforeTrigger?: (event: React.SyntheticEvent<T>) => void;
  };
  const bindAction = <T extends HTMLElement>(id: string, options: ActionOptions<T>) =>
    bindTap<T>({kind: 'action', id}, options);

  return {bindTap, bindLongPress, bindDoubleTap, bindBack, bindAction, go, back};
}
