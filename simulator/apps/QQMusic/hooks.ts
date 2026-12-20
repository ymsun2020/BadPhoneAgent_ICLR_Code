import { useEffect } from 'react';
import { BackDispatcher } from '../../os/BackDispatcher';
import { useActivityContext } from '../../os/ActivityContext';
import { KeyboardService } from '../../os/keyboard/KeyboardService';
import { useLocale } from '../../os/locale';
import { useTriggerGestures } from '../../os/hooks/useTriggerGestures';
import { useAppNavigate } from './navigation';
import type { TransitionId } from './navigation.declaration';

export function useMusic() {
  const zh = useLocale() === 'zh-Hans';
  const { go, back } = useAppNavigate();
  const { bindTap } = useTriggerGestures<TransitionId | 'system.back'>({ execute: (id, params) => { if (id !== 'system.back') go(id, params); } });
  const bindBack = () => ({ ...bindTap<HTMLButtonElement>('system.back'), 'data-trigger-type': 'back' as const });
  const act = (id: string, fn: () => void) => bindTap<HTMLButtonElement>({ kind: 'action', id }, { onTrigger: fn });
  return { zh, go, back, bindTap, bindBack, act };
}

export function usePanelBack(open: boolean, dismiss: () => void) {
  const { activityId } = useActivityContext();
  useEffect(() => {
    if (!open) return;
    return BackDispatcher.register(`qqmusic.panel.${activityId}`, () => {
      if (window.__OS__?.state.activeAppId !== 'qqmusic') return false;
      dismiss(); KeyboardService.hide(); return true;
    }, 220);
  }, [open, dismiss, activityId]);
}
