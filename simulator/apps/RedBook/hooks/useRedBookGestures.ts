import type React from 'react';
import { useLocation } from 'react-router-dom';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useTriggerGestures } from '../../../os/hooks/useTriggerGestures';
import type { TransitionId } from '../navigation.declaration';
import { useAppNavigate } from '../navigation';

type SystemTriggerId = 'system.back';
type GestureId = TransitionId | SystemTriggerId;

export function useRedBookGestures() {
  const { go, back: routeBack } = useAppNavigate();
  const { pathname } = useLocation();
  const parents: Record<string, string> = { '/publish/text': '/?tab=discover', '/publish/text/template': '/publish/text', '/publish/text/final': '/me?tab=notes&sub=public', '/publish/images/final': '/me?tab=notes&sub=public', '/edit-profile': '/me?tab=notes&sub=public' };
  const backWithFallback = useBackWithFallback(parents[pathname] || '/?tab=discover');
  const back = (steps = 1) => steps > 1 ? routeBack(steps) : backWithFallback();
  const { bindTap, bindLongPress, bindDoubleTap } = useTriggerGestures<GestureId>({
    execute: (id, params) => {
      if (id === 'system.back') return;
      go(id, params);
    },
  });

  type TriggerTapOptions<T extends HTMLElement> = {
    params?: Record<string, string | number>;
    preventDefault?: boolean;
    stopPropagation?: boolean;
    beforeTrigger?: (event: React.SyntheticEvent<T>) => void;
    onTrigger?: () => void;
  };

  const bindBack = <T extends HTMLElement>(
    options?: (TriggerTapOptions<T> & { steps?: number }) | undefined,
  ) => {
    const { steps, params } = options ?? {};
    const binding = bindTap<T>('system.back', { params: { ...(params ?? {}), steps: steps ?? 1 } });
    return { ...binding, 'data-trigger-type': 'back' as const, onClick: (event: React.MouseEvent<T>) => {
      if (options?.preventDefault) event.preventDefault();
      if (options?.stopPropagation) event.stopPropagation();
      options?.beforeTrigger?.(event);
      (document.activeElement as HTMLElement | null)?.blur(); KeyboardService.hide();
      if (options?.onTrigger) options.onTrigger(); else back(steps ?? 1);
    } };

  };

  return {
    bindTap,
    bindLongPress,
    bindDoubleTap,
    bindBack,
    go,
    back,
  };
}

