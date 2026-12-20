import { useNavigate } from 'react-router-dom';
import { useTriggerGestures } from '../../os/hooks/useTriggerGestures';
import { KeyboardService } from '../../os/keyboard/KeyboardService';

export function useMeituanNav() {
  const navigate = useNavigate();
  const { bindTap } = useTriggerGestures<string>();
  const go = (path: string, replace = false) => { KeyboardService.hide(); document.activeElement instanceof HTMLElement && document.activeElement.blur(); navigate(path, { replace }); };
  return {
    go,
    link: (id: string, path: string, replace = false) => bindTap<HTMLButtonElement>(id, { onTrigger: () => go(path, replace) }),
    action: (id: string, onTrigger: () => void) => bindTap<HTMLButtonElement>({ kind: 'action', id }, { onTrigger }),
    back: () => ({ ...bindTap<HTMLButtonElement>('system.back'), 'data-trigger-type': 'back' }),
  };
}
