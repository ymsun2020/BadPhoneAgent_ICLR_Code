import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useSearchParams } from 'react-router-dom';
import { ImageAttachmentEditor, ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { useWeiboStore } from './state';
import { useWeiboStrings } from './hooks/useWeiboStrings';
import { useWeiboGestures } from './hooks/useWeiboGestures';
export function AttachmentEditor({draftKey}:{draftKey:string}) {
 const images=useWeiboStore(s=>s.imageDrafts?.[draftKey]),t=useWeiboStrings(),{bindTap,bindAction, }=useWeiboGestures();
 return <ImageAttachmentEditor images={images||[]} labels={t} open={bindTap('weibo.attachments.open',{params:{draftKey},beforeTrigger:()=>{(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();}})} remove={path=>bindAction('weibo.attachments.remove',{params:{path},onTrigger:()=>{useWeiboStore.getState().setImageDraft(draftKey,(images||[]).filter(p=>p!==path));}})}/>;
}
export function AttachmentPage() {
 const [q]=useSearchParams(),key=q.get('draftKey')||'',t=useWeiboStrings(),{bindBack,bindAction,back}=useWeiboGestures();
 return <ImageAttachmentGallery key={key} labels={t} initial={useWeiboStore.getState().imageDrafts?.[key]||[]} limit={9} cancel={bindBack()} select={(path,toggle)=>bindAction('weibo.attachments.select.item',{params:{path},onTrigger:toggle})} confirm={(images,fail)=>bindAction('weibo.attachments.confirm',{onTrigger:()=>{if(useWeiboStore.getState().setImageDraft(key,images))back();else fail();}})}/>;
}
