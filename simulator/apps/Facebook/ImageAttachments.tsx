import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useSearchParams } from 'react-router-dom';
import { ImageAttachmentEditor, ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { useFacebookStore } from './state';
import { useFacebookStrings } from './hooks/useFacebookStrings';
import { useFacebookGestures } from './hooks/useFacebookGestures';
export function AttachmentEditor({draftKey}:{draftKey:string}) {
 const images=useFacebookStore(s=>s.imageDrafts?.[draftKey]),t=useFacebookStrings(),{bindTap,bindAction, }=useFacebookGestures();
 return <ImageAttachmentEditor images={images||[]} labels={t} open={bindTap('facebook.attachments.open',{params:{draftKey},beforeTrigger:()=>{(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}})} remove={path=>bindAction('facebook.attachments.remove',{params:{path},onTrigger:()=>{useFacebookStore.getState().setImageDraft(draftKey,(images||[]).filter(p=>p!==path));}})}/>;
}
export function AttachmentPage() {
 const [q]=useSearchParams(),key=q.get('draftKey')||'',t=useFacebookStrings(),{bindBack,bindAction,back}=useFacebookGestures();
 return <ImageAttachmentGallery key={key} labels={t} initial={useFacebookStore.getState().imageDrafts?.[key]||[]} limit={9} cancel={bindBack()} select={(path,toggle)=>bindAction('facebook.attachments.select.item',{params:{path},onTrigger:toggle})} confirm={(images,fail)=>bindAction('facebook.attachments.confirm',{onTrigger:()=>{if(useFacebookStore.getState().setImageDraft(key,images))back();else fail();}})}/>;
}
