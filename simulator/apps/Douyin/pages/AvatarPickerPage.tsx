import { useBackWithFallback as useProfileReturn } from '@/os/hooks/useBackWithFallback';
import { useMediaItems } from '@/os/hooks/useMediaItems';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { isSendableImage } from '@/ui/media/images';
import { Page, Scroll } from '../components';
import { useDouyinStore } from '../state';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { IcCamera, IcClose } from '../res/icons';
export function AvatarPickerPage(){
 const returnToProfile=useProfileReturn('/me/edit', true, ['/me']);
 const items=useMediaItems('image',true).filter(x=>isSendableImage(x.path)),t=useDouyinStrings(),{bindBack,bindAction,back}=useDouyinGestures();
 return <Page className="dy-avatar-picker"><header><button aria-label={t.cancel} {...bindBack()}><IcClose size={27}/></button><b>{t.allPhotos}⌄</b><span/></header><Scroll><div className="dy-avatar-grid"><div className="dy-avatar-camera"><IcCamera size={45}/><span>{t.takeAvatar}</span></div>{items.map(item=><button key={item.path} aria-label={item.name} {...bindAction('douyin.avatar.select.photo',{params:{path:item.path},onTrigger:()=>{if(useDouyinStore.getState().setAvatar(item.path))returnToProfile();}})}><AsyncFsImage path={item.path} alt={item.name}/></button>)}</div></Scroll></Page>;
}
