import React, { useEffect, useState } from 'react';
import { Camera, ChevronRight, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { pickMedia } from '../../../os/MediaService';
import { Header, MeituanIcon, useMtCopy } from '../components';
import { useMeituanStore } from '../state';
import { useMeituanNav } from '../navigation';

export function SettingsPage() {
  const t=useMtCopy();const {link}=useMeituanNav();
  return <div className="mt-page"><Header title={t('设置','Settings')}/><main className="mt-scroll mt-pad" data-scroll-container="main" data-scroll-direction="vertical"><div className="mt-setting-group"><button {...link('settings.profile.open','/profile')}>{t('个人信息','Personal information')}<ChevronRight size={17}/></button><button {...link('settings.address.open','/address')}>{t('收货地址','Delivery address')}<ChevronRight size={17}/></button></div><div className="mt-setting-group"><button {...link('settings.account.open','/account')}>{t('账号安全','Account security')}<ChevronRight size={17}/></button><button {...link('settings.reviews.open','/review-center?tab=reviewed')}>{t('我的评价','My reviews')}<ChevronRight size={17}/></button><button {...link('settings.language.open','/language')}>{t('语言切换 / Language','Language')}<ChevronRight size={17}/></button></div></main></div>;
}

export default function ProfilePage() {
  const t=useMtCopy();const {go,link,action}=useMeituanNav();const user=useMeituanStore(s=>s.user);const update=useMeituanStore(s=>s.updateProfile);
  const [params]=useSearchParams();const field=params.get('edit');const validField=field==='nickname'||field==='bio'||field==='birthday'?field:null;
  const [draft,setDraft]=useState('');const [error,setError]=useState('');
  useEffect(()=>{if(validField){setDraft(user[validField]);setError('');}},[validField]);
  const limit=validField==='nickname'?30:validField==='bio'?100:10;
  const valid=validField==='nickname'?!!draft.trim()&&Array.from(draft.trim()).length<=30:true;
  const title=validField==='nickname'?t('修改昵称','Edit nickname'):validField==='bio'?t('编辑简介','Edit bio'):t('生日','Birthday');
  const save=()=>{if(validField&&valid&&update({[validField]:draft})){go('/profile',true);}else setError(t('请输入1–30个字符的昵称','Enter a nickname of 1–30 characters'));};
  const pickAvatar=async()=>{const result=await pickMedia({type:'image',multiple:false,title:t('选择头像','Choose avatar')});if(!result.cancelled&&result.selected[0])update({avatar:result.selected[0].uri});};
  return <div className="mt-page"><Header title={t('个人信息','Personal information')}/><main className="mt-scroll mt-profile" data-scroll-container="main" data-scroll-direction="vertical"><button className="mt-profile-avatar" aria-label={t('修改头像','Change avatar')} onClick={pickAvatar}>{user.avatar?<img src={user.avatar} alt=""/>:<MeituanIcon size={92}/>}<span><Camera size={17}/></span></button><section className="mt-setting-group">
    <button {...link('profile.nickname.open','/profile?edit=nickname',true)}><span>{t('昵称','Nickname')}</span><span>{user.nickname}<ChevronRight size={15}/></span></button>
    <div className="mt-static-row"><span>{t('美团号','Meituan ID')}</span><span>{user.account}</span></div>
    <button {...link('profile.bio.open','/profile?edit=bio',true)}><span>{t('简介','Bio')}</span><span>{user.bio||t('一句话介绍自己','A few words about you')}<ChevronRight size={15}/></span></button>
    <button {...link('profile.birthday.open','/profile?edit=birthday',true)}><span>{t('生日','Birthday')}</span><span>{user.birthday||t('填写生日完善信息','Add your birthday')}<ChevronRight size={15}/></span></button>
  </section></main>
  {validField&&<div className="mt-overlay" onClick={()=>go('/profile',true)}><section className="mt-profile-sheet" role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()}><header><h2>{title}</h2><button aria-label={t('关闭','Close')} onClick={()=>go('/profile',true)}><X size={20}/></button></header><div className="mt-profile-input"><label htmlFor="mt-profile-draft">{validField==='nickname'?t('昵称','Nickname'):validField==='bio'?t('简介','Bio'):t('生日','Birthday')}</label><input id="mt-profile-draft" value={draft} type={validField==='birthday'?'date':'text'} onChange={e=>setDraft(Array.from(e.target.value).slice(0,limit).join(''))} onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing)save();}} data-action="profile.field.input"/><button aria-label={t('清空','Clear')} data-keep-keyboard="true" onClick={()=>setDraft('')}><X size={13}/></button></div>{validField==='nickname'&&<p>{t('昵称限制1–30个字符，一个汉字为1个字符。','1–30 characters. A Chinese character counts as one.')}</p>}{error&&<p role="alert">{error}</p>}<button className="mt-yellow" disabled={!valid} data-keep-keyboard="true" {...action('profile.save',save)}>{t('保存','Save')}</button></section></div>}
  </div>;
}
