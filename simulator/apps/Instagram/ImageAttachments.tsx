import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useSearchParams } from 'react-router-dom';
import { ImageAttachmentEditor, ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { useInstagramStore } from './state';
import { useInstagramStrings } from './hooks/useInstagramStrings';
import { useInstagramGestures } from './hooks/useInstagramGestures';
export function AttachmentEditor({draftKey}:{draftKey:string}) {
 const images=useInstagramStore(s=>s.imageDrafts?.[draftKey]),t=useInstagramStrings(),{bindTap,bindAction, }=useInstagramGestures();
 return <ImageAttachmentEditor images={images||[]} labels={t} open={bindTap('instagram.attachments.open',{params:{draftKey},beforeTrigger:()=>{(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}})} remove={path=>bindAction('instagram.attachments.remove',{params:{path},onTrigger:()=>{useInstagramStore.getState().setImageDraft(draftKey,(images||[]).filter(p=>p!==path));}})}/>;
}
export function AttachmentPage() {
 const [q]=useSearchParams(),key=q.get('draftKey')||'',t=useInstagramStrings(),{bindBack,bindAction,back}=useInstagramGestures();
 return <ImageAttachmentGallery key={key} labels={t} initial={useInstagramStore.getState().imageDrafts?.[key]||[]} limit={9} cancel={bindBack()} select={(path,toggle)=>bindAction('instagram.attachments.select.item',{params:{path},onTrigger:toggle})} confirm={(images,fail)=>bindAction('instagram.attachments.confirm',{onTrigger:()=>{if(useInstagramStore.getState().setImageDraft(key,images))back();else fail();}})}/>;
}
