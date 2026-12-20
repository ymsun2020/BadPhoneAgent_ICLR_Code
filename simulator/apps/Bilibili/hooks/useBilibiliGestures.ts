import type React from 'react';
import { useTriggerGestures } from '../../../os/hooks/useTriggerGestures';
import type { TransitionId } from '../navigation.declaration';
import { useAppNavigate } from '../navigation';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { KeyboardService } from '@/os/keyboard/KeyboardService';

type SystemTriggerId = 'system.back';
type GestureId = TransitionId | SystemTriggerId;

export function useBilibiliGestures() {
  const { go, back } = useAppNavigate();
  const backWithFallback = useBackWithFallback('/?tab=recommend');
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
    const binding = bindTap<T>('system.back', {
      params: { ...(params ?? {}), steps: steps ?? 1 },
    });
    return { ...binding, 'data-trigger-type': 'back' as const, onClick: (event: React.MouseEvent<T>) => {
      if (options?.preventDefault) event.preventDefault();
      if (options?.stopPropagation) event.stopPropagation();
      options?.beforeTrigger?.(event);
      // A visible navigation button should leave the page in one tap, even
      // while the software keyboard is open. Hardware Back remains OS-owned.
      (document.activeElement as HTMLElement | null)?.blur();
      KeyboardService.hide();
      if (options?.onTrigger) options.onTrigger();
      else if (steps && steps > 1) back(steps);
      else backWithFallback();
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
