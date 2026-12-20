import { useTriggerGestures } from '../../os/hooks/useTriggerGestures';
import { useAppNavigate } from './navigation';
import type { TransitionId } from './navigation.declaration';
import { useLocale } from '../../os/locale';
export function useXianyuGestures(){
 const {go,back}=useAppNavigate();
 const {bindTap}=useTriggerGestures<TransitionId|'system.back'>({execute:(id,params)=>{if(id!=='system.back')go(id,params);}});
 const bindBack=()=>({...bindTap('system.back'),'data-trigger-type':'back' as const});
 return {bindTap,bindBack,go,back};
}
export function useCopy(){const zh=useLocale()==='zh-Hans';return (cn:string,en:string)=>zh?cn:en;}
