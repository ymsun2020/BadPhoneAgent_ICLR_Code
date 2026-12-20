import { useLocation } from 'react-router-dom';
import { useDismissPanels } from '@/os/hooks/useDismissPanels';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import type React from 'react';
import { useTriggerGestures } from '../../../os/hooks/useTriggerGestures';
import type { TransitionId } from '../navigation.declaration';
import { useAppNavigate } from '../navigation';

type GestureId = TransitionId | 'system.back';

export function useQQGestures() {
  const dismissPanels = useDismissPanels();
  const reportDone = new URLSearchParams(useLocation().search).get('panel') === 'reported';
  const {go, back} = useAppNavigate();
  const backWithFallback=useBackWithFallback('/');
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
    return {...binding, 'data-trigger-type': 'back' as const, onClick: () => { (document.activeElement as HTMLElement|null)?.blur(); KeyboardService.hide(); if(options?.onTrigger) options.onTrigger(); else if(reportDone) dismissPanels(); else if((options?.steps??1)>1) back(options!.steps); else backWithFallback(); }};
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
