import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useSearchParams } from 'react-router-dom';
import { ImageAttachmentEditor } from '@/ui/media/ImageAttachments';
import { QQPhotoPicker } from './PhotoPicker';
import { useQQStore } from './state';
import { useQQStrings } from './hooks/useQQStrings';
import { useQQGestures } from './hooks/useQQGestures';
export function AttachmentEditor({draftKey}:{draftKey:string}) {
 const images=useQQStore(s=>s.imageDrafts?.[draftKey]),t=useQQStrings(),{bindTap,bindAction, }=useQQGestures();
 return <ImageAttachmentEditor images={images||[]} labels={t} open={bindTap('qq.attachments.open',{params:{draftKey},beforeTrigger:()=>{(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}})} remove={path=>bindAction('qq.attachments.remove',{params:{path},onTrigger:()=>{useQQStore.getState().setImageDraft(draftKey,(images||[]).filter(p=>p!==path));}})}/>;
}
export function AttachmentPage() {
 const [q]=useSearchParams(),key=q.get('draftKey')||'',{bindAction}=useQQGestures();
 const chatId=key.startsWith('chat:')?key.slice(5):null;
 const back=useBackWithFallback(chatId ? `/chat/${encodeURIComponent(chatId)}` : '/');
 return <QQPhotoPicker key={key} initial={useQQStore.getState().imageDrafts?.[key]||[]} send={!!chatId} cancel={bindAction('qq.attachments.cancel',{onTrigger:back})} select={(path,toggle)=>bindAction('qq.attachments.select.item',{params:{path},onTrigger:toggle})} confirm={(images,fail)=>bindAction('qq.attachments.confirm',{onTrigger:()=>{const s=useQQStore.getState();if(!s.setImageDraft(key,images)){fail();return;}if(chatId&&!useQQStore.getState().sendMessage(chatId,true)){fail();return;}back();}})}/>;
}
