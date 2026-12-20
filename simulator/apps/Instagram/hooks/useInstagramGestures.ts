import type React from 'react';
import { useTriggerGestures } from '../../../os/hooks/useTriggerGestures';
import type { TransitionId } from '../navigation.declaration';
import { useAppNavigate } from '../navigation';

type GestureId = TransitionId | 'system.back';

export function useInstagramGestures() {
  const {go, back} = useAppNavigate();
  const {bindTap, bindLongPress, bindDoubleTap} = useTriggerGestures<GestureId>({
    execute: (id, params) => {
      if (id === 'system.back') return;
      go(id, params);
    },
  });

  const bindBack = <T extends HTMLElement>(options?: {steps?: number; onTrigger?: () => void}) => {
    const binding = bindTap<T>('system.back', {
      params: {steps: options?.steps ?? 1},
      beforeTrigger: options?.onTrigger,
    });
    return {...binding, 'data-trigger-type': 'back' as const};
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
