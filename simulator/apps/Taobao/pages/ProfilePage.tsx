import React, { useEffect, useRef, useState } from 'react';
import { Copy, Eye, Shirt, UserRound, Ellipsis, QrCode } from 'lucide-react';
import { useAppStrings } from '../../../os/useAppStrings';
import { useBackWithFallback } from '../../../os/hooks/useBackWithFallback';
import { KeyboardService } from '../../../os/keyboard/KeyboardService';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStore } from '../state';
import { IcNavBack, IcNavForward } from '../res/icons';
import { getTaobaoNicknameLength, trimTaobaoNickname } from './profileName';
import { BackDispatcher } from '../../../os/BackDispatcher';
import { ClipboardService } from '../../../os/ClipboardService';
import { pickMedia } from '../../../os/MediaService';
import { AsyncFsImage } from '../../../os/components/AsyncFsImage';
import QRCode from 'qrcode';
import './Profile.css';

const zh = {
  back: '返回', profile: '个人主页', edit: '编辑资料', info: '个人信息', nickname: '淘宝昵称',
  account: '淘宝账号', intro: '自我介绍', introHint: '填写我的名字，帮助好友认出我', gender: '性别',
  genderHint: '性别信息将用于逛逛等社交场景', signature: '个性签名', birthday: '生日',
  birthdayHint: '填写后生日当天会有福利哦', qr: '我的二维码', avatar: '更换头像和挂件',
  save: '保存', placeholder: '请设置你的淘宝昵称', copy: '复制昵称', copied: '昵称已复制',
  rules: '限 4-24个字符(1汉字=2字符，1英文或数字=1字符)。', suggestions: '也可以试试推荐昵称：',
  invalid: '请输入4-24个字符的昵称', following: '关注', followers: '粉丝', friends: '好友',
  member: '会员等级', memberScore: '淘气值', benefits: '查看88VIP专属权益', journey: '淘宝历程',
  registration: '注册日期', registeredDays: '注册天数', saved: '累计省钱', savedYear: '今年省钱',
  spentMonth: '本月消费', badges: '成就勋章', archive: '我的档案', size: '我的尺码', sizeArchive: '我的尺码档案',
  sizeHint: '完善尺码，选购更合适', wardrobe: '我的衣橱', wardrobeHint: '导入电子衣橱，快捷收纳管理',
  import: '去导入', stylist: 'AI造型师', stylistHint: '一键试穿百变穿搭、发型', skin: '我的肤质',
  skinHint: '完善肤质档案，推荐更精准哦！', complete: '去填写', browse: '前往逛逛主页', day: '天', yuan: '元',
};
const en: Record<keyof typeof zh, string> = {
  back: 'Back', profile: 'Profile', edit: 'Edit profile', info: 'Personal information', nickname: 'Taobao nickname',
  account: 'Taobao ID', intro: 'Introduction', introHint: 'Help friends recognize you', gender: 'Gender',
  genderHint: 'Used on social pages', signature: 'Signature', birthday: 'Birthday', birthdayHint: 'Add your birthday for benefits',
  qr: 'My QR code', avatar: 'Change avatar and decoration', save: 'Save', placeholder: 'Enter your Taobao nickname',
  copy: 'Copy nickname', copied: 'Nickname copied', rules: 'Use 4–24 characters (Chinese: 2; English letters or digits: 1).',
  suggestions: 'Try a suggested nickname:', invalid: 'Enter a nickname of 4–24 characters', following: 'Following',
  followers: 'Followers', friends: 'Friends', member: 'Membership', memberScore: 'Tao score', benefits: 'View 88VIP benefits',
  journey: 'Taobao journey', registration: 'Joined', registeredDays: 'Days joined', saved: 'Total saved', savedYear: 'Saved this year',
  spentMonth: 'Spent this month', badges: 'Achievements', archive: 'My preferences', size: 'My size', sizeArchive: 'My size profile',
  sizeHint: 'Find your best fit', wardrobe: 'My wardrobe', wardrobeHint: 'Import and organize your wardrobe', import: 'Import',
  stylist: 'AI stylist', stylistHint: 'Try outfits and hairstyles', skin: 'My skin', skinHint: 'Complete your skin profile',
  complete: 'Complete', browse: 'Explore profile', day: ' days', yuan: ' yuan',
};
const useProfileStrings = () => useAppStrings(zh, en);

export const TaobaoAvatar: React.FC<{ className?: string }> = ({ className = '' }) => {
  const avatarText = useTaobaoStore(state => state.user.avatarText);
  const avatar = useTaobaoStore(state => state.user.avatar);
  return <span className={`tb-profile-avatar ${className}`} aria-hidden="true">{avatar ? <AsyncFsImage path={avatar} alt=""/> : avatarText}</span>;
};

const ProfilePage: React.FC = () => {
  const s = useProfileStrings();
  const user = useTaobaoStore(state => state.user);
  const { bindTap, bindBack } = useTaobaoGestures();
  return <div className="tb-profile-page tb-profile-overview" data-status-bar-foreground="dark">
    <main data-scroll-container="main" data-scroll-direction="vertical">
      <header className="tb-profile-overview-header">
        <button aria-label={s.back} {...bindBack()}><IcNavBack size={24} /></button>
        <span>{s.browse}</span>
      </header>
      <section className="tb-profile-identity">
        <TaobaoAvatar />
        <div className="tb-profile-identity-copy"><strong>{user.name}</strong><span>tb8829 <QrCode size={13} /></span></div>
        <div className="tb-profile-social">{[[28, s.following], [0, s.followers], [2, s.friends]].map(([value, label]) => <span key={label}><b>{value}</b>{label}</span>)}</div>
        <button className="tb-profile-edit-button" {...bindTap('profile.edit.open')}>{s.edit}</button>
      </section>
      <section className="tb-profile-membership">
        <div>{s.member}<small>{user.memberLevel}</small></div><strong>{s.memberScore} 520</strong><span>{s.benefits}<IcNavForward size={14} /></span>
      </section>
      <section className="tb-profile-journey">
        <header>{s.journey}<small>{s.registration} 2021.01.01</small></header>
        <div className="tb-profile-stats">{[['—', s.registeredDays], ['268', s.saved], ['88', s.savedYear], ['0.00', s.spentMonth]].map(([value, label]) => <span key={label}><b>{value}</b>{label}</span>)}</div>
        <div className="tb-profile-badges"><span>{s.badges}</span><div><strong>0<small> / 757</small></strong><span aria-hidden="true">✦　✿　✧　❀　✦</span><IcNavForward size={16} /></div></div>
      </section>
      <section className="tb-profile-archive">
        <h2>{s.archive}<Eye size={19} /></h2>
        <div className="tb-profile-archive-card"><header><UserRound size={17} />{s.size}<IcNavForward size={18} /></header><div className="tb-profile-size"><span><UserRound size={36} /></span><div><strong>{s.sizeArchive}</strong><p>{s.sizeHint}</p></div></div></div>
        <div className="tb-profile-archive-card"><header><Shirt size={17} />{s.wardrobe}</header><div className="tb-profile-archive-prompt"><strong>{s.wardrobeHint}</strong><span>{s.import}</span></div><footer><b>{s.stylist}</b> {s.stylistHint}<IcNavForward size={12} /></footer></div>
        <div className="tb-profile-archive-card"><header><UserRound size={17} />{s.skin}</header><div className="tb-profile-archive-prompt"><strong>{s.skinHint}</strong><span>{s.complete}</span></div></div>
      </section>
    </main>
  </div>;
};

export const ProfileEditPage: React.FC = () => {
  const s = useProfileStrings(), user = useTaobaoStore(state => state.user), update = useTaobaoStore(state => state.updateProfile);
  const { bindTap, bindBack } = useTaobaoGestures();
  const [field, setField] = useState<'intro' | 'gender' | 'signature' | 'birthday' | 'qr' | null>(null);
  const [draft, setDraft] = useState(''), [notice, setNotice] = useState(''), [qr, setQr] = useState('');
  useEffect(() => { if (!field) return; return BackDispatcher.register('taobao.profile.editor', () => { if (window.__OS__?.state.activeAppId !== 'taobao') return false; setField(null); return true; }, 220); }, [field]);
  useEffect(() => { if (field === 'qr') void QRCode.toDataURL('taobao://profile/tb8829', {width:240,margin:1}).then(setQr); }, [field]);
  const open = (key: Exclude<typeof field, null>) => { setField(key); setDraft(key === 'qr' ? '' : user[key] ?? ''); setNotice(''); };
  const save = () => { if (!field || field === 'qr') return; if (!update({[field]:draft.trim()})) { setNotice(s.back === '返回' ? '请检查填写内容' : 'Check the value'); return; } KeyboardService.hide(); setField(null); };
  const avatar = async () => { const result = await pickMedia({type:'image',multiple:false,title:s.avatar}); if (!result.cancelled && result.selected[0]) update({avatar:result.selected[0].path}); };
  return <div className="tb-profile-page tb-profile-info" data-status-bar-foreground="dark">
    <header className="tb-profile-header"><button aria-label={s.back} {...bindBack()}><IcNavBack size={25} /></button><h1>{s.info}</h1><span /></header>
    <main data-scroll-container="main" data-scroll-direction="vertical">
      <button className="tb-profile-avatar-panel" aria-label={s.avatar} onClick={() => void avatar()}><TaobaoAvatar /><span>{s.avatar}</span></button>
      <section className="tb-profile-info-rows">
        <button className="tb-profile-info-row" onClick={() => { ClipboardService.copyText('tb8829', 'taobao'); setNotice(s.back === '返回' ? '淘宝账号已复制' : 'Account copied'); }}><span>{s.account}</span><span>tb8829 <Copy size={15} /></span></button>
        <button className="tb-profile-info-row" {...bindTap('profile.nickname.open')}><span>{s.nickname}</span><span>{user.name}</span><IcNavForward size={19} /></button>
        {(['intro','gender','signature','birthday'] as const).map(key => <button key={key} className="tb-profile-info-row" onClick={() => open(key)}><span>{s[key]}</span><span className={!user[key] ? 'tb-profile-placeholder' : ''}>{user[key] || (key === 'intro' ? s.introHint : key === 'gender' ? s.genderHint : key === 'birthday' ? s.birthdayHint : '')}</span><IcNavForward size={19}/></button>)}
        <button className="tb-profile-info-row" onClick={() => open('qr')}><span>{s.qr}</span><span/><QrCode size={19}/></button>
      </section>{notice && !field && <p role="status">{notice}</p>}
    </main>
    {field && <div className="tb-profile-modal"><section role="dialog" aria-modal="true" aria-label={s[field]}><header><button onClick={() => setField(null)}>{s.back}</button><strong>{s[field]}</strong>{field !== 'qr' && <button data-keep-keyboard data-action="profile.field.save" onClick={save}>{s.save}</button>}</header>
      {field === 'qr' ? <div className="tb-profile-qr"><TaobaoAvatar/><strong>{user.name}</strong>{qr && <img src={qr} alt={s.qr}/>}<p>tb8829</p></div> : field === 'gender' ? <div className="tb-profile-choices">{['男','女','保密'].map(value => <button key={value} aria-pressed={draft===value} onClick={() => setDraft(value)}>{s.back === '返回' ? value : ({男:'Male',女:'Female',保密:'Prefer not to say'} as Record<string,string>)[value]} {draft===value?'✓':''}</button>)}</div> : <input aria-label={s[field]} data-action="profile.field.input" type={field === 'birthday' ? 'date' : 'text'} maxLength={field==='signature'?60:100} value={draft} onChange={e=>setDraft(e.target.value)}/>}
      {notice && <p role="alert">{notice}</p>}
    </section></div>}
  </div>;
};

export const NicknameEditPage: React.FC = () => {
  const s = useProfileStrings();
  const userName = useTaobaoStore(state => state.user.name);
  const updateProfileName = useTaobaoStore(state => state.updateProfileName);
  const [draft, setDraft] = useState(userName);
  const [notice, setNotice] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { bindTap, bindBack } = useTaobaoGestures();
  const returnToInfo = useBackWithFallback('/profile/edit', true);
  const count = getTaobaoNicknameLength(draft);
  const trimmedLength = getTaobaoNicknameLength(draft.trim());
  const valid = trimmedLength >= 4 && trimmedLength <= 24;
  const recommendations = [trimTaobaoNickname(`${userName}_1`), trimTaobaoNickname(`${userName}_2`), trimTaobaoNickname(`${userName}_3`), '米白的乔木', '纯白色的丘树', '爱吃桃酥的蛋挞'];
  const save = () => {
    if (!valid || !updateProfileName(draft)) { setNotice(s.invalid); return; }
    inputRef.current?.blur();
    KeyboardService.hide();
    returnToInfo();
  };
  return <div className="tb-profile-page tb-nickname-page" data-status-bar-foreground="dark">
    <header className="tb-profile-header tb-nickname-header"><button aria-label={s.back} {...bindBack()}><IcNavBack size={25} /></button><h1>{s.nickname}</h1><button className="tb-nickname-save" data-keep-keyboard="true" disabled={!valid} {...bindTap({ kind: 'action', id: 'profile.nickname.save' }, { onTrigger: save })}>{s.save}</button></header>
    <main data-scroll-container="main" data-scroll-direction="vertical">
      <div className="tb-nickname-input-row">
        <input ref={inputRef} aria-label={s.nickname} aria-describedby="tb-nickname-rules tb-nickname-count" placeholder={s.placeholder} value={draft} data-caret-on-focus="end"
          {...bindTap({ kind: 'action', id: 'profile.nickname.input' }, { onTrigger: () => {} })}
          onChange={event => { setDraft(trimTaobaoNickname(event.target.value)); setNotice(''); }}
          onKeyDown={event => { if (event.key === 'Enter' && !event.nativeEvent.isComposing) { event.preventDefault(); save(); } }} />
        <button aria-label={s.copy} data-keep-keyboard="true" {...bindTap({ kind: 'action', id: 'profile.nickname.copy' }, { onTrigger: () => {
          ClipboardService.copyText(draft, 'taobao'); setNotice(s.copied);
        } })}><Copy size={19} /></button>
      </div>
      <span id="tb-nickname-count" className="tb-profile-sr-only" aria-live="polite">{count}/24</span>
      <div className="tb-nickname-help"><p id="tb-nickname-rules">{s.rules}</p><p>{s.suggestions}</p></div>
      <div className="tb-nickname-suggestions">{recommendations.map((name, index) => <button key={index} data-keep-keyboard="true"
        {...bindTap({ kind: 'action', id: 'profile.nickname.suggest' }, { params: { value: name }, onTrigger: () => { setDraft(name); setNotice(''); } })}>{name}</button>)}</div>
      {notice && <p className="tb-nickname-notice" role="status">{notice}</p>}
    </main>
  </div>;
};

export default ProfilePage;
