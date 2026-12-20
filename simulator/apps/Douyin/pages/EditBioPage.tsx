import { useBackWithFallback as useProfileReturn } from '@/os/hooks/useBackWithFallback';
import { useState } from 'react';
import { Page, dismissKeyboard } from '../components';
import { useDouyinStore } from '../state';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { IcBack } from '../res/icons';

export function EditBioPage() {
 const returnToProfile=useProfileReturn('/me/edit', true);
  const user = useDouyinStore(s => s.user);
  const [bio, setBio] = useState(user.bio);
  const t = useDouyinStrings();
  const { bindBack, bindAction, back } = useDouyinGestures();
  const valid = Array.from(bio.trim()).length <= 200;
  return <Page className="dy-edit-name">
    <header data-keep-keyboard="true">
      <button aria-label={t.back} {...bindBack()}><IcBack/></button>
      <b>{t.profileBio}</b>
      <button disabled={!valid} {...bindAction('douyin.bio.save', { onTrigger: () => {
        if (useDouyinStore.getState().setBio(bio)) { dismissKeyboard(); returnToProfile(); }
      } })}>{t.saveProfile}</button>
    </header>
    <main data-scroll-container="main" data-scroll-direction="vertical">
      <textarea data-caret-on-focus="end" autoFocus rows={5} value={bio} aria-label={t.profileBio} placeholder={t.bioHint}
        data-action="douyin.bio.input" data-action-type="input" onChange={e => setBio(e.target.value)}/>
      <small>{Array.from(bio).length}/200</small>
    </main>
  </Page>;
}
