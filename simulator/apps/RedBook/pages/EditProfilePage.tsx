import { useMediaItems } from '@/os/hooks/useMediaItems';
import { useBackWithFallback as useProfileReturn } from '@/os/hooks/useBackWithFallback';
import { Photo } from '../components/Photo';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRedBookStrings } from '../hooks/useRedBookStrings';
import { IcCamera, IcNavBack, IcNavForward } from '../res/icons';
import { useRedBookStore } from '../state';
import { useRedBookGestures } from '../hooks/useRedBookGestures';

export const EditProfilePage: React.FC = () => {
  const s = useRedBookStrings();
  const returnToProfile = useProfileReturn('/edit-profile', true);
  const user = useRedBookStore(s => s.user);
  const updateUser = useRedBookStore(s => s.updateUser);
  const { bindBack, bindTap } = useRedBookGestures();
  const [query] = useSearchParams();
  const fields = [
    { key: 'avatar', label: s.profile_avatar, value: user.avatar },
    { key: 'name', label: s.name, value: user.name },
    { key: 'userCover', label: s.cover_image, value: user.userCover },
    { key: 'intro', label: s.editprofilepage_bio, value: user.intro },
    { key: 'gender', label: s.gender, value: user.gender },
    { key: 'birthday', label: s.birthday, value: user.birthday },
    { key: 'address', label: s.region, value: user.address },
    { key: 'job', label: s.occupation, value: user.job },
    { key: 'school', label: s.school, value: user.school },
  ];
  const field = query.get('mode') === 'edit' ? fields.find(f => f.key === query.get('field')) : undefined;
  const [draft, setDraft] = useState('');
  useEffect(() => { setDraft(field?.value || ''); }, [field?.key, field?.value]);
  const images = useMediaItems('image', true);
  const imageField = field?.key === 'avatar' || field?.key === 'userCover';
  const nameField = field?.key === 'name';
  const value = draft.trim();
  const nameLength = Array.from(draft).length;
  // The collected name editor displays a 2–24 character limit and rejects @<>/.
  const validName = Array.from(value).length >= 2 && nameLength <= 24 && !/[@<>/]/.test(draft);
  const canSave = !!field && (!nameField || (validName && value !== field.value))
    && (field.key !== 'gender' || ['Male', 'Female'].includes(value))
    && (!['avatar', 'userCover'].includes(field.key) || /^(https?:\/\/|\/)/.test(value));

  const placeholders: Record<string, string> = {
    intro: s.introduce_yourself, gender: s.select_gender, birthday: s.select_birthday,
    address: s.select_region, job: s.select_occupation, school: s.select_school,
  };
  const renderField = (key: string) => {
    const item = fields.find(f => f.key === key)!;
    const displayValue = key === 'gender'
      ? (item.value === 'Male' ? s.male : item.value === 'Female' ? s.female : '')
      : item.value;
    return <button key={key} className={`rb-profile-row ${key === 'userCover' ? 'rb-profile-cover-row' : ''}`}
      {...bindTap('editProfile.field.open', { params: { field: key } })}>
      <span className="rb-profile-label">{item.label}</span>
      {key === 'userCover' ? <Photo src={item.value} alt="" className="rb-profile-cover" />
        : <span className={`rb-profile-value ${displayValue ? '' : 'rb-profile-placeholder'}`}>{displayValue || placeholders[key]}</span>}
      <IcNavForward size={18} aria-hidden="true" />
    </button>;
  };
  const renderInfo = (label: string, content: string) => <div className="rb-profile-row">
    <span className="rb-profile-label">{label}</span><span className="rb-profile-value">{content}</span>
  </div>;

  return <div className="rb-edit-profile text-app-text">
    <div className="rb-profile-header">
      <button aria-label={s.cancel} {...bindBack()}><IcNavBack size={24} /></button>
      <h1>{nameField ? s.edit_name : field?.label || s.edit_profile}</h1>
      {field ? <button data-keep-keyboard="true" className="rb-profile-save" disabled={!canSave}
        {...bindTap({ kind: 'action', id: 'editProfile.field.save' }, { onTrigger: () => {
          if (!canSave || !field) return;
          updateUser({ [field.key]: value });
          (document.activeElement as HTMLElement | null)?.blur(); KeyboardService.hide();
          returnToProfile();
        } })}>{s.languagesettingspage_save}</button>
        : <button {...bindTap('editProfile.preview', { params: { userId: user.id } })}>{s.preview}</button>}
    </div>
    <div className={`rb-profile-body ${field ? 'rb-profile-body-editing' : ''}`} data-scroll-container="main" data-scroll-direction="vertical">
      {nameField ? <>
        <div className="rb-profile-name-card">
          <input data-caret-on-focus="end" id="profile-field" aria-label={s.name} aria-describedby="profile-name-rules"
            type="text" value={draft}
            {...bindTap({ kind: 'action', id: 'editProfile.field.input' }, { params: { value: draft }, onTrigger: () => {} })}
            onChange={e => setDraft(Array.from(e.target.value).slice(0, 24).join(''))} />
          <span className="rb-profile-name-count" aria-live="polite">{nameLength}/24</span>
        </div>
        <p id="profile-name-rules" className="rb-profile-name-rules">{s.name_rules}</p>
      </> : field ? <div className="bg-app-surface rounded-xl p-4">
        {imageField ? <div className="block text-sm mb-3">{field.label}</div> : <label className="block text-sm mb-3" htmlFor="profile-field">{field.label}</label>}
        {imageField ? <>
          <div className="flex justify-center mb-4"><Photo src={draft} alt={field.label} className={field.key === 'avatar' ? 'w-28 h-28 object-cover rounded-full' : 'w-full h-36 object-cover rounded-lg'} /></div>
          <p className="mb-3 font-medium">{s.choose_from_album}</p>
          <div className="grid grid-cols-3 gap-2">{images.map(item => <button key={item.path} type="button" aria-label={item.name} aria-pressed={draft === item.path}
            className={`relative aspect-square overflow-hidden rounded ${draft === item.path ? 'ring-2 ring-red-500' : ''}`}
            {...bindTap({ kind: 'action', id: 'editProfile.field.input' }, { params: { value: item.path }, onTrigger: () => setDraft(item.path) })}>
            <Photo src={item.path} alt={item.name} className="w-full h-full object-cover" />
            {draft === item.path && <span aria-hidden="true" className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6">✓</span>}
          </button>)}</div>
          {!images.length && <p className="py-4 text-gray-500">{s.media_empty}</p>}
        </> : field.key === 'gender' ? <select id="profile-field" value={draft}
          {...bindTap({ kind: 'action', id: 'editProfile.field.input' }, { params: { value: draft }, onTrigger: () => {} })}
          onChange={e => setDraft(e.target.value)} className="w-full p-3 border rounded">
          <option value="">{s.select_gender}</option><option value="Male">{s.male}</option><option value="Female">{s.female}</option>
        </select> : <input data-caret-on-focus="end" id="profile-field" type={field.key === 'birthday' ? 'date' : 'text'} value={draft}
          maxLength={500} className="w-full p-3 border rounded text-[16px]"
          {...bindTap({ kind: 'action', id: 'editProfile.field.input' }, { params: { value: draft }, onTrigger: () => {} })} onChange={e => setDraft(e.target.value)} />}
      </div> : <>
        <div className="rb-profile-avatar-area">
          <button className="rb-profile-avatar" aria-label={s.profile_avatar}
            {...bindTap('editProfile.field.open', { params: { field: 'avatar' } })}>
            <Photo src={user.avatar} alt="" />
            <span className="rb-profile-avatar-camera" aria-hidden="true"><IcCamera size={16} /></span>
          </button>
        </div>
        <div className="rb-profile-group">
          {renderField('name')}
          {renderInfo(s.rednote_id_3, user.id.replace('user_', ''))}
          {renderInfo(s.id_verification, s.real_name_hidden)}
          {renderField('userCover')}
        </div>
        <div className="rb-profile-group">{renderField('intro')}</div>
        <div className="rb-profile-group">
          {['gender', 'birthday', 'address', 'job', 'school'].map(renderField)}
          {renderInfo(s.original_content, s.not_verified_yet)}
        </div>
      </>}
    </div>
  </div>;
};
