import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useSearchParams } from 'react-router-dom';
import { ImageAttachmentEditor, ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { useYouTubeStore } from './state';
import { useYouTubeStrings } from './hooks/useYouTubeStrings';
import { useYouTubeGestures } from './hooks/useYouTubeGestures';
export function AttachmentEditor({draftKey}:{draftKey:string}) {
 const images=useYouTubeStore(s=>s.imageDrafts?.[draftKey]),t=useYouTubeStrings(),{bindTap,bindAction, }=useYouTubeGestures();
 return <ImageAttachmentEditor images={images||[]} labels={t} open={bindTap('youtube.attachments.open',{params:{draftKey},beforeTrigger:()=>{(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}})} remove={path=>bindAction('youtube.attachments.remove',{params:{path},onTrigger:()=>{useYouTubeStore.getState().setImageDraft(draftKey,(images||[]).filter(p=>p!==path));}})}/>;
}
export function AttachmentPage() {
 const [q]=useSearchParams(),key=q.get('draftKey')||'',t=useYouTubeStrings(),{bindBack,bindAction,back}=useYouTubeGestures();
 return <ImageAttachmentGallery key={key} labels={t} initial={useYouTubeStore.getState().imageDrafts?.[key]||[]} limit={9} cancel={bindBack()} select={(path,toggle)=>bindAction('youtube.attachments.select.item',{params:{path},onTrigger:toggle})} confirm={(images,fail)=>bindAction('youtube.attachments.confirm',{onTrigger:()=>{if(useYouTubeStore.getState().setImageDraft(key,images))back();else fail();}})}/>;
}
