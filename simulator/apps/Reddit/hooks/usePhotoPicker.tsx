import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppStrings } from '@/os/useAppStrings';
import { getFileUriAsync } from '@/os/FileSystemService';
import { getMediaItem } from '@/os/MediaService';
import type { MediaPickerOptions, MediaPickerResult } from '@/os/types';
import { ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useRedditGestures } from './useRedditGestures';

const zh = {imageAdd:'添加照片',imageRemove:'移除照片',imageGallery:'照片',imageDone:'完成',imageCancel:'取消',imageEmpty:'没有照片',imageUnavailable:'照片不可用，请重新选择。'};
const en = {imageAdd:'Add photos',imageRemove:'Remove photo',imageGallery:'Photos',imageDone:'Done',imageCancel:'Cancel',imageEmpty:'No photos',imageUnavailable:'Photo unavailable. Choose again.'};

/** App-local picker keeps Reddit localized without changing the system picker used by other apps. */
export function usePhotoPicker() {
  const labels = useAppStrings(zh, en);
  const { bindTap } = useRedditGestures();
  const [limit, setLimit] = useState<number | null>(null);
  const pending = useRef<((result: MediaPickerResult) => void) | null>(null);
  const finish = useCallback((result: MediaPickerResult) => {
    pending.current?.(result);pending.current=null;setLimit(null);
  }, []);
  useEffect(() => () => {pending.current?.({cancelled:true,selected:[]});pending.current=null;}, []);
  const pickMedia = useCallback((options: MediaPickerOptions = {}) => {
    (document.activeElement as HTMLElement | null)?.blur();KeyboardService.hide();
    return new Promise<MediaPickerResult>(resolve => {
      pending.current?.({cancelled:true,selected:[]});pending.current=resolve;
      setLimit(options.multiple ? (options.maxSelect || 20) : 1);
    });
  }, []);
  const picker = limit === null ? null : <ImageAttachmentGallery initial={[]} labels={labels} limit={limit} accentColor="#d93900"
    cancel={bindTap({kind:'action',id:'reddit.photos.cancel'},{onTrigger:()=>finish({cancelled:true,selected:[]})})}
    select={(path,toggle)=>bindTap({kind:'action',id:'reddit.photos.select'},{params:{path},onTrigger:toggle})}
    confirm={(paths,fail)=>bindTap({kind:'action',id:'reddit.photos.confirm'},{onTrigger:()=>{void (async()=>{
      const items=paths.map(getMediaItem);if(items.some(item=>!item)){fail();return;}
      const selected=await Promise.all(items.map(async item=>({...item!,uri:await getFileUriAsync(item!.path)||''})));
      if(selected.some(item=>!item.uri)){fail();return;}
      finish({cancelled:false,selected});
    })();}})}/>;
  return {pickMedia,picker};
}
