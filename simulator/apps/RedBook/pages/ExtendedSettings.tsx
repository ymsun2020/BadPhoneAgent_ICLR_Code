import React from 'react';
import { useRedBookStore } from '../state';
import { useRedBookView } from '../data/view';
import { useRedBookGestures } from '../hooks/useRedBookGestures';
import { IcNavBack } from '../res/icons';
import { useRedBookStrings } from '../hooks/useRedBookStrings';

function SettingsFrame({ title, children }: { title: string; children: React.ReactNode }) {
  const { bindBack } = useRedBookGestures();
  return <div className="rb-extended-settings"><header className="rb-header"><button aria-label="返回" {...bindBack()}><IcNavBack/></button><b>{title}</b><span/></header><div className="rb-settings-body" data-scroll-container="main" data-scroll-direction="vertical">{children}</div></div>;
}

export function AppearancePage({ kind }: { kind: 'font' | 'dark' }) {
  const general = useRedBookStore(s=>s.settings.general), t=useRedBookStrings();
  const choices=kind==='font'?[['small','小'],['standard','标准'],['large','大'],['extraLarge','特大']]:[['system','跟随系统'],['light','普通模式'],['dark','深色模式']];
  const value=kind==='font'?(general.fontSize||'standard'):(general.darkMode||'system');
  return <SettingsFrame title={kind==='font'?t.font_size:t.dark_mode}>
    {kind==='font'&&<div className="rb-font-preview"><b>预览字体大小</b><p>记录生活，发现身边的美好。</p><small>设置后，笔记、评论和聊天文字会随之调整。</small></div>}
    <div className="rb-settings-card">{choices.map(([id,label])=><label key={id} className="rb-settings-choice"><span>{label}</span><input type="radio" name={kind} value={id} checked={value===id} onChange={()=>useRedBookStore.getState().updateSettings('general',{[kind==='font'?'fontSize':'darkMode']:id})}/></label>)}</div>
  </SettingsFrame>;
}

export function BlockedUsersPage() {
  const blocked=useRedBookStore(s=>s.blockedUserIds), ids=blocked||[], view=useRedBookView(), t=useRedBookStrings();
  return <SettingsFrame title={t.blocked_users}><p className="rb-settings-note">加入黑名单后无法继续给对方发送私信。可在聊天设置中添加黑名单用户。</p>{!ids.length?<p className="rb-empty">暂无黑名单用户</p>:<div className="rb-settings-card">{ids.map(id=><div className="rb-settings-choice" key={id}><span>{view.usersById[id]?.name||id}</span><button onClick={()=>useRedBookStore.getState().setUserBlocked(id,false)}>解除</button></div>)}</div>}</SettingsFrame>;
}

export function ThirdPartyDataPage() {
  const enabled=useRedBookStore(s=>s.settings.privacy.thirdPartyData??true), t=useRedBookStrings();
  return <SettingsFrame title={t.third_party_data}><div className="rb-settings-card"><label className="rb-settings-choice"><span>允许第三方数据合作</span><input type="checkbox" checked={enabled} onChange={e=>useRedBookStore.getState().updateSettings('privacy',{thirdPartyData:e.target.checked})}/></label></div><p className="rb-settings-note">关闭后，不允许使用第三方合作数据进行个性化推荐。此设置保存在当前设备；本环境未向第三方发送个人数据。</p></SettingsFrame>;
}
