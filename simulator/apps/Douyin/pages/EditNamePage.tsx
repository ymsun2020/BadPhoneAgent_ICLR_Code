import { useBackWithFallback as useProfileReturn } from '@/os/hooks/useBackWithFallback';
import { useState } from 'react';
import { Page, dismissKeyboard } from '../components';
import { useDouyinStore } from '../state';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { IcBack } from '../res/icons';
export function EditNamePage(){
 const returnToProfile=useProfileReturn('/me/edit', true);
 const user=useDouyinStore(s=>s.user),[name,setName]=useState(user.nickname),t=useDouyinStrings(),{bindBack,bindAction,back}=useDouyinGestures();
 const valid=!!name.trim()&&Array.from(name.trim()).length<=20;
 return <Page className="dy-edit-name"><header data-keep-keyboard="true"><button aria-label={t.back} {...bindBack()}><IcBack/></button><b>{t.profileName}</b><button disabled={!valid} {...bindAction('douyin.name.save',{onTrigger:()=>{if(useDouyinStore.getState().setNickname(name)){dismissKeyboard();returnToProfile();}}})}>{t.saveProfile}</button></header><main data-scroll-container="main" data-scroll-direction="vertical"><input data-caret-on-focus="end" autoFocus value={name} aria-label={t.profileName} placeholder={t.nameHint} data-action="douyin.name.input" data-action-type="input" onChange={e=>setName(e.target.value)}/><small>{t.nameLimit} · {Array.from(name).length}/20</small></main></Page>;
}
