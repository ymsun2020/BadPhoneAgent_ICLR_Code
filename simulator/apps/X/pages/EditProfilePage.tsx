import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { useState } from 'react';
import { ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { XImage } from '../components/XMedia';
import { useXStore } from '../state';
import { useXGestures } from '../hooks/useXGestures';
import { useXStrings } from '../hooks/useXStrings';

export function EditProfilePage() {
  const user = useXStore(s => s.user);
  const [draft, setDraft] = useState({name:user.name,bio:user.bio||'',location:user.location||'',website:user.website||'',avatar:user.avatar,banner:user.banner||''});
  const [photoField,setPhotoField] = useState<'avatar'|'banner'|null>(null);
  const [failed,setFailed] = useState(false);
  const t = useXStrings();
  const returnToProfile=useBackWithFallback('/profile', true);
  const {bindTap} = useXGestures();
  const dismiss=()=>{(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();};
  const changed=Object.entries(draft).some(([key,value])=>value!==(user[key as keyof typeof draft]||''));
  const save=()=>{if(useXStore.getState().updateProfile(draft)){dismiss();returnToProfile();}else setFailed(true);};
  if(photoField)return <ImageAttachmentGallery initial={draft[photoField]?.startsWith('/sdcard/')?[draft[photoField]]:[]} labels={t} limit={1}
    cancel={bindTap({kind:'action',id:'profile.edit.photo.cancel'},{onTrigger:()=>setPhotoField(null)})}
    select={(path,toggle)=>bindTap({kind:'action',id:'profile.edit.photo.select'},{params:{path},onTrigger:toggle})}
    confirm={(images,fail)=>bindTap({kind:'action',id:'profile.edit.photo.confirm'},{onTrigger:()=>{if(!images[0]){fail();return;}setDraft(d=>({...d,[photoField]:images[0]}));setPhotoField(null);}})}/>;
  return <section className="x-profile-editor h-full flex flex-col pt-10 bg-app-bg text-app-text">
    <header className="flex items-center gap-3 px-4 py-2 border-b border-app-border shrink-0" data-keep-keyboard="true">
      <button className="min-h-11" {...bindTap({kind:'action',id:'profile.edit.cancel'},{onTrigger:()=>{dismiss();returnToProfile();}})}>{t.compose_cancel}</button>
      <strong className="flex-1">{t.profile_edit_button}</strong>
      <button className="rounded-full bg-app-text text-app-bg px-4 py-2 font-bold disabled:opacity-40" disabled={!changed||!draft.name.trim()} {...bindTap({kind:'action',id:'profile.edit.save'},{onTrigger:save})}>{t.profile_edit_save}</button>
    </header>
    <main className="flex-1 min-h-0 overflow-y-auto" data-scroll-container="main" data-scroll-direction="vertical">
      <button className="x-edit-banner" aria-label={t.profile_edit_banner} {...bindTap({kind:'action',id:'profile.edit.banner'},{onTrigger:()=>{dismiss();setPhotoField('banner');}})}>{draft.banner&&<XImage src={draft.banner} alt={t.profile_edit_banner}/>}<span>＋ {t.profile_edit_banner}</span></button>
      <button className="x-edit-avatar" aria-label={t.profile_edit_avatar} {...bindTap({kind:'action',id:'profile.edit.avatar'},{onTrigger:()=>{dismiss();setPhotoField('avatar');}})}><XImage src={draft.avatar} alt={t.profile_edit_avatar}/><span>＋</span></button>
      <div className="px-4 pb-6 space-y-4">
        {(['name','bio','location','website'] as const).map(field=><label key={field} className="x-edit-field"><span>{t[`profile_edit_${field}`]}</span>{field==='bio'?<textarea data-caret-on-focus="end" value={draft[field]} maxLength={160} rows={3} data-action={`profile.edit.${field}.input`} data-action-type="input" onChange={e=>setDraft(d=>({...d,[field]:e.target.value}))}/>:<input data-caret-on-focus="end" value={draft[field]} maxLength={field==='name'?50:field==='location'?30:100} inputMode={field==='website'?'url':undefined} data-action={`profile.edit.${field}.input`} data-action-type="input" onChange={e=>setDraft(d=>({...d,[field]:e.target.value}))}/>}</label>)}
        {failed&&<p role="alert">{t.profile_edit_invalid}</p>}
      </div>
    </main>
  </section>;
}
