import { useMediaItems } from '@/os/hooks/useMediaItems';
import { BackDispatcher } from '@/os/BackDispatcher';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Page, Header, Scroll, Avatar, dismissKeyboard } from '../components';
import { useQQStore } from '../state';
import { useQQGestures } from '../hooks/useQQGestures';
import { useQQStrings } from '../hooks/useQQStrings';
import { Photo } from '../media';
import { nicknameLength, limitNickname, signatureLength, limitSignature, NICKNAME_LIMIT, SIGNATURE_LIMIT } from '../profileLimits';
import { IcNext, IcImage, IcCamera, IcClose, IcStar, IcFile, IcSettings } from '../res/icons';

export function MePage() {
 const s = useQQStore(), t = useQQStrings(), { bindTap, bindAction } = useQQGestures();
 const [nicknameSheet, setNicknameSheet] = useState(false);
 useEffect(() => {
  if (!nicknameSheet) return;
  return BackDispatcher.register('qq.profile.nicknameSheet', () => {
   if (window.__OS__?.state.activeAppId !== 'qq') return false;
   setNicknameSheet(false); return true;
  }, 220);
 }, [nicknameSheet]);
 return <Page className="qq-profile-page">
  <Header title={t.myProfile}><button aria-label={t.editProfile} {...bindTap('qq.profile.edit')}><IcSettings/></button></Header>
  <Scroll>
   <div className="qq-profile-identity">
    <Avatar id={s.user.id} large/>
    <div><button className="qq-profile-name" aria-label={t.changeNickname} {...bindAction('qq.profile.nickname.menu', { onTrigger: () => setNicknameSheet(true) })}>{s.user.nickname}</button><p>QQ: {s.user.account}</p></div>
   </div>
   <button className="qq-profile-signature" {...bindTap('qq.profile.signature.open', { params: { returnTo: 'profile' } })}><span>{s.user.signature || t.signatureHint}</span><IcNext size={20}/></button>
   <div className="qq-profile-divider"/>
   <button className="qq-profile-row" {...bindTap('qq.profile.edit')}><IcFile size={22}/><span>{t.profileDetails}</span><small>{t.completeProfile}</small><IcNext size={20}/></button>
   <div className="qq-profile-divider"/>
   <button className="qq-profile-row" {...bindTap('qq.space.open')}><IcStar size={23}/><span>{t.profileSpace}</span><small>{t.shareNews}</small><IcNext size={20}/></button>
  </Scroll>
  <footer className="qq-profile-footer"><button {...bindTap('qq.profile.edit')}>{t.editProfile}</button></footer>
  {nicknameSheet && <div className="qq-profile-scrim" onClick={() => setNicknameSheet(false)}><section className="qq-profile-actions" role="dialog" aria-modal="true" aria-label={t.nickname} onClick={e => e.stopPropagation()}><button {...bindTap('qq.profile.nickname.open', { params: { returnTo: 'profile' }, beforeTrigger: () => setNicknameSheet(false) })}>{t.changeNickname}</button><button className="qq-profile-cancel" {...bindAction('qq.profile.nickname.menu.close', { onTrigger: () => setNicknameSheet(false) })}>{t.cancel}</button></section></div>}
 </Page>;
}

export function EditProfilePage() {
 const s = useQQStore(), t = useQQStrings(), { bindTap } = useQQGestures();
 return <Page><Header title={t.editProfile}/><Scroll>
  <button className="qq-setting-row" {...bindTap('qq.profile.avatar.open')}>{t.avatar}<Avatar id={s.user.id}/><IcNext/></button>
  <button className="qq-setting-row" {...bindTap('qq.profile.nickname.open')}>{t.nickname}<span>{s.user.nickname}</span><IcNext/></button>
  <div className="qq-setting-row">{t.account}<span>{s.user.account}</span></div>
  <button className="qq-setting-row" {...bindTap('qq.profile.signature.open')}>{t.signature}<span>{s.user.signature || t.signatureHint}</span><IcNext/></button>
 </Scroll></Page>;
}

export function NicknamePage() {
 const s = useQQStore(), [value, setValue] = useState(s.user.nickname), t = useQQStrings(), { bindTap, bindAction, go } = useQQGestures();
 const [query] = useSearchParams(), input = useRef<HTMLInputElement>(null), composing = useRef(false);
 const returnPath = query.get('returnTo') === 'profile' ? '/me' : '/me/edit';
 const save = () => {
  if (s.updateProfile('nickname', value)) { dismissKeyboard(); go('qq.profile.nickname.save', {}, { popTo: returnPath, mode: 'replace' }); }
 };
 return <Page className="qq-nickname-page"><Header title={t.changeNickname}><button className="qq-nickname-done" disabled={!value.trim() || nicknameLength(value) > NICKNAME_LIMIT} data-keep-keyboard="true" {...bindTap('qq.profile.nickname.save', { onTrigger: save })}>{t.done}</button></Header>
  <div className="qq-nickname-field"><input ref={input} data-caret-on-focus="end" aria-label={t.nickname} value={value} data-action="qq.profile.nickname.input" data-action-type="input" onCompositionStart={() => { composing.current = true; }} onCompositionEnd={e => { composing.current = false; setValue(limitNickname(e.currentTarget.value)); }} onChange={e => setValue(composing.current ? e.target.value : limitNickname(e.target.value))}/>{value && <button aria-label={t.clearText} data-keep-keyboard="true" {...bindAction('qq.profile.nickname.clear', { onTrigger: () => { setValue(''); input.current?.focus(); } })}><IcClose size={13}/></button>}</div>
  <small className="qq-profile-counter">{nicknameLength(value)}/{NICKNAME_LIMIT}{t.characterUnit}</small>
 </Page>;
}

export function SignaturePage() {
 const s = useQQStore(), [value, setValue] = useState(s.user.signature), t = useQQStrings(), { bindTap, bindAction, go } = useQQGestures();
 const [query] = useSearchParams(), [historyOpen, setHistoryOpen] = useState(false), composing = useRef(false);
 const returnPath = query.get('returnTo') === 'profile' ? '/me' : '/me/edit';
 const history = [...new Set(s.profileEditIds.slice().reverse().map(id => s.profileEdits[id]).filter(edit => edit?.field === 'signature').map(edit => edit.value))];
 useEffect(() => {
  if (!historyOpen) return;
  return BackDispatcher.register('qq.profile.signatureHistory', () => {
   if (window.__OS__?.state.activeAppId !== 'qq') return false;
   setHistoryOpen(false); return true;
  }, 220);
 }, [historyOpen]);
 return <Page className="qq-signature-page"><Header><button className="qq-primary" disabled={value === s.user.signature || signatureLength(value) > SIGNATURE_LIMIT} data-keep-keyboard="true" {...bindTap('qq.profile.signature.save', { onTrigger: () => { if (s.updateProfile('signature', value)) { dismissKeyboard(); go('qq.profile.signature.save', {}, { popTo: returnPath, mode: 'replace' }); } } })}>{t.publishWork}</button></Header>
  <Scroll><div className="qq-signature-editor"><textarea data-caret-on-focus="end" aria-label={t.signature} placeholder={t.signatureHint} value={value} data-action="qq.profile.signature.input" data-action-type="input" onCompositionStart={() => { composing.current = true; }} onCompositionEnd={e => { composing.current = false; setValue(limitSignature(e.currentTarget.value)); }} onChange={e => setValue(composing.current ? e.target.value : limitSignature(e.target.value))}/></div>
   <div className="qq-signature-meta"><span>{signatureLength(value)}/{SIGNATURE_LIMIT}</span><button {...bindAction('qq.profile.signature.history', { onTrigger: () => { dismissKeyboard(); setHistoryOpen(true); } })}>{t.signatureHistory}<IcNext size={18}/></button></div>
  </Scroll>
  {historyOpen && <div className="qq-profile-scrim" onClick={() => setHistoryOpen(false)}><section className="qq-profile-actions qq-signature-history" role="dialog" aria-modal="true" aria-label={t.signatureHistory} onClick={e => e.stopPropagation()}><h3>{t.signatureHistory}</h3>{history.length ? history.map((signature, index) => <button key={index} {...bindAction('qq.profile.signature.history.select', { params: { index }, onTrigger: () => { setValue(limitSignature(signature)); setHistoryOpen(false); } })}>{signature || t.signatureEmpty}</button>) : <p className="qq-empty">{t.signatureHistoryEmpty}</p>}<button className="qq-profile-cancel" {...bindAction('qq.profile.signature.history.close', { onTrigger: () => setHistoryOpen(false) })}>{t.cancel}</button></section></div>}
 </Page>;
}
export function AvatarPage(){const [q]=useSearchParams(),panel=q.get('panel'),path=q.get('path')||'',items=useMediaItems('image', true),s=useQQStore(),t=useQQStrings(),{bindTap,go}=useQQGestures(),valid=items.some(i=>i.path===path);return <Page><Header title={t.avatar}>{panel==='preview'&&<button className="qq-primary" disabled={!valid} {...bindTap('qq.profile.avatar.save',{onTrigger:()=>{if(s.updateProfile('avatar',path))go('qq.profile.avatar.save',{}, {popTo:'/me/edit',mode:'replace'});}})}>{t.confirm}</button>}</Header><Scroll>{!panel?<><div className="qq-avatar-preview"><Avatar id="me" large/><IcCamera/></div><button className="qq-setting-row" {...bindTap('qq.profile.avatar.gallery')}><IcImage/>{t.chooseAvatar}<IcNext/></button></>:panel==='gallery'?<><h3 className="qq-section">{t.recent}</h3><div className="qq-gallery avatar">{items.map(item=><button key={item.path} aria-label={item.name} {...bindTap('qq.profile.avatar.preview',{params:{path:item.path}})}><Photo path={item.path}/></button>)}</div>{!items.length&&<p className="qq-empty">{t.noPhotos}</p>}</>:<div className="qq-avatar-preview">{valid&&<Photo path={path}/>}<p>{t.preview}</p></div>}</Scroll></Page>;}
