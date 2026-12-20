import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useSearchParams } from 'react-router-dom';
import { ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { XImage } from './components/XMedia';
import { IcImage } from './res/icons';
import { useXStore } from './state';
import { useXStrings } from './hooks/useXStrings';
import { useXGestures } from './hooks/useXGestures';

/** Keep attached media beside the text, where it will appear in the published post. */
export function AttachmentPreview({ draftKey }: { draftKey: string }) {
  const images = useXStore(s => s.imageDrafts?.[draftKey]);
  const t = useXStrings();
  const { bindTap } = useXGestures();
  if (!images?.length) return null;
  return <div className={`x-attached-photos count-${images.length}`} data-keep-keyboard="true">
    {images.map((path, index) => <div className="x-attached-photo" key={path}>
      <XImage src={path} alt={`${t.imageGallery} ${index + 1}`} />
      <button aria-label={`${t.imageRemove} ${index + 1}`} {...bindTap({ kind: 'action', id: 'x.attachments.remove' }, {
        params: { path },
        onTrigger: () => useXStore.getState().setImageDraft(draftKey, images.filter(p => p !== path)),
      })}>×</button>
    </div>)}
  </div>;
}

export function AttachmentEditor({ draftKey }: { draftKey: string }) {
  const t = useXStrings();
  const { bindTap } = useXGestures();
  return <button className="x-add-photos" aria-label={t.imageAdd} data-keep-keyboard="true" {...bindTap('x.attachments.open', {
    params: { draftKey },
    beforeTrigger: () => {
      (document.activeElement as HTMLElement | null)?.blur();
      KeyboardService.hide();
    },
  })}><IcImage size={23}/><span>{t.imageAdd}</span></button>;
}

export function AttachmentPage() {
  const [q] = useSearchParams();
  const key = q.get('draftKey') || '';
  const t = useXStrings();
  const { bindBack, bindTap, back } = useXGestures();
  return <ImageAttachmentGallery key={key} labels={t} initial={useXStore.getState().imageDrafts?.[key] || []} limit={key.startsWith('chat:') ? 1 : 4}
    cancel={bindBack()}
    select={(path, toggle) => bindTap({ kind: 'action', id: 'x.attachments.select.item' }, { params: { path }, onTrigger: toggle })}
    confirm={(images, fail) => bindTap({ kind: 'action', id: 'x.attachments.confirm' }, { onTrigger: () => {
      if (useXStore.getState().setImageDraft(key, images)) back(); else fail();
    } })}/>;
}
