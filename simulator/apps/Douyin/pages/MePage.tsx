import { useSearchParams } from 'react-router-dom';
import { videoIdsForSource } from '../data';
import { useDouyinStore } from '../state';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { Avatar, Page, Scroll } from '../components';
import { IcMenu, IcSearch } from '../res/icons';
import { VideoGrid } from './Discover';
export function MePage() {
  const [query] = useSearchParams(), tab = query.get('tab') || 'works';
  const user = useDouyinStore(s => s.user), t = useDouyinStrings(), { bindTap } = useDouyinGestures();
  const videos = useDouyinStore(s => s.videos), draft = useDouyinStore(s => s.createDraft);
  const mutualCount = user.followingUserIds.filter(id => user.followedByUserIds?.includes(id)).length;
  const ids = videoIdsForSource(tab, user, '', '', '', videos);
  return <Page tabs statusBarForeground="light" className="dy-profile-page dy-me-page"><div className="dy-profile-cover"><header className="dy-me-header"><span>{t.description}</span><button className="dy-icon" aria-label={t.search} {...bindTap('douyin.search.open')}><IcSearch/></button><IcMenu/></header><div className="dy-profile-identity"><button aria-label={t.changeAvatar} {...bindTap('douyin.avatar.open')}><Avatar user={user} large/></button><div><button {...bindTap('douyin.profile.edit.open')}><h2>{user.nickname}</h2></button><small>{t.idLabel}：{user.id}</small></div></div></div><Scroll><div className="dy-profile-info"><div className="dy-me-stats"><div className="dy-profile-counts"><span><b>{user.likes}</b><span>{t.likesReceived}</span></span><button {...bindTap('douyin.following.open', { params: { tab: 'mutual' } })}><b>{mutualCount}</b><span>{t.mutual}</span></button><button aria-label={t.followingList} {...bindTap('douyin.following.open')}><b>{user.followingUserIds.length}</b><span>{t.following}</span></button><button {...bindTap('douyin.following.open', { params: { tab: 'followers' } })}><b>{user.followers}</b><span>{t.followers}</span></button></div><button className="dy-edit-entry" {...bindTap('douyin.profile.edit.open')}>{t.editProfile}</button></div><p>{user.bio}</p></div><nav className="dy-me-content-tabs">{[['works', t.works], ['daily', t.daily], ['saved', t.save], ['liked', t.favorites]].map(([id, label]) => <button key={id} className={tab === id ? 'active' : ''} {...bindTap('douyin.me.tab.switch', { params: { tab: id } })}>{label}</button>)}</nav>{tab === 'works' && draft && (draft.images.length > 0 || draft.media || draft.caption) && <button className="dy-draft-entry" {...bindTap('douyin.create.open')}>{t.drafts} · {t.continueEditing}</button>}{ids.length ? <VideoGrid ids={ids} source={tab}/> : <p className="dy-empty">{t.noContent}</p>}</Scroll></Page>;
}
