import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import type React from 'react';
import { useTriggerGestures } from '../../../os/hooks/useTriggerGestures';
import type { TransitionId } from '../navigation.declaration';
import { useAppNavigate } from '../navigation';

type SystemTriggerId = 'system.back';
type GestureId = TransitionId | SystemTriggerId;

export function useWechatGestures() {
  const { go, back } = useAppNavigate();
  const backWithFallback=useBackWithFallback('/');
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
    const { steps=1, params, ...rest } = options || {};
    const binding = bindTap<T>('system.back', { ...rest, params: { ...(params ?? {}), steps } });
    return { ...binding, 'data-trigger-type': 'back' as const, onClick:(event:React.MouseEvent<T>)=>{
      if(options?.stopPropagation)event.stopPropagation();
      if(options?.preventDefault)event.preventDefault();
      options?.beforeTrigger?.(event);
      (document.activeElement as HTMLElement|null)?.blur();
      KeyboardService.hide();
      if(options?.onTrigger)options.onTrigger();
      else if(steps>1)back(steps);
      else backWithFallback();
    }};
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

