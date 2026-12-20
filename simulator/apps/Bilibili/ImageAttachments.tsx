import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useSearchParams } from 'react-router-dom';
import { ImageAttachmentEditor, ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { useBilibiliStore } from './state';
import { useBilibiliStrings } from './hooks/useBilibiliStrings';
import { useBilibiliGestures } from './hooks/useBilibiliGestures';
export function AttachmentEditor({draftKey}:{draftKey:string}) {
 const images=useBilibiliStore(s=>s.imageDrafts?.[draftKey]),t=useBilibiliStrings(),{bindTap, }=useBilibiliGestures();
 return <ImageAttachmentEditor images={images||[]} labels={t} open={bindTap('bilibili.attachments.open',{params:{draftKey},beforeTrigger:()=>{(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}})} remove={path=>bindTap({kind:'action',id:'bilibili.attachments.remove'},{params:{path},onTrigger:()=>{useBilibiliStore.getState().setImageDraft(draftKey,(images||[]).filter(p=>p!==path));}})}/>;
}
export function AttachmentPage() {
 const [q]=useSearchParams(),key=q.get('draftKey')||'',t=useBilibiliStrings(),{bindBack,bindTap,back}=useBilibiliGestures();
 return <ImageAttachmentGallery key={key} labels={t} initial={useBilibiliStore.getState().imageDrafts?.[key]||[]} limit={9} cancel={bindBack()} select={(path,toggle)=>bindTap({kind:'action',id:'bilibili.attachments.select.item'},{params:{path},onTrigger:toggle})} confirm={(images,fail)=>bindTap({kind:'action',id:'bilibili.attachments.confirm'},{onTrigger:()=>{if(useBilibiliStore.getState().setImageDraft(key,images))back();else fail();}})}/>;
}
