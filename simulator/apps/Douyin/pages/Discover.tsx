import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, useParams, useSearchParams } from 'react-router-dom';
import { LIVE_ROOMS, ROOM_IDS, searchVideoIds, videoIdsForSource } from '../data';
import { useDouyinStore } from '../state';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { Avatar, count, dismissKeyboard, Header, IMAGES, Page, Scroll, ScrollMemory, useUsers, useVideos } from '../components';
import { WorkCover } from '../media';
import { IcClose, IcImage, IcLike, IcMenu, IcMore, IcNext, IcPlay, IcSearch, IcSend } from '../res/icons';
export function VideoGrid({ ids, q = '', source = 'search', authorId = '' }: { ids: string[]; q?: string; source?: string; authorId?: string }) {
  const t = useDouyinStrings(), users = useUsers(), videos = useVideos(), { bindTap, bindAction } = useDouyinGestures(), liked = useDouyinStore(s => s.user.likedVideoIds);
  return <div className={`dy-video-grid ${source !== 'search' ? 'dy-profile-grid' : ''}`}>{ids.map(id => { const video = videos[id], active = liked.includes(id); return <article key={id} data-video-id={id}><button className="dy-grid-cover" aria-label={video.caption} {...bindTap('douyin.video.open', { params: { videoId: id, q, source, authorId } })}><WorkCover video={video}/>{video.kind === 'image' ? <><IcImage size={13}/><small>{video.images?.length || 1}</small></> : <><IcPlay size={13} fill="white"/><small>{video.duration}</small></>}</button><p>{video.caption}</p><div className="dy-grid-meta"><span><Avatar user={users[video.authorId]}/><small>{users[video.authorId].nickname}<br/>{t.date}</small></span><button aria-label={active ? t.liked : t.like} aria-pressed={active} className={active ? 'dy-liked' : ''} {...bindAction('douyin.video.like.toggle', { params: { videoId: id }, onTrigger: () => useDouyinStore.getState().toggleLike(id) })}><IcLike size={16} fill={active ? 'currentColor' : 'none'}/><small>{count(video.likeCount + Number(active))}</small></button></div></article>; })}</div>;
}
function SearchResults({ q, tab }: { q: string; tab: string }) {
  const ref = useRef<HTMLDivElement>(null), memory = useContext(ScrollMemory), key = `search:${q}:${tab}`;
  const users = useUsers(), t = useDouyinStrings(), { bindTap } = useDouyinGestures();
  const overlay = useDouyinStore(s => s.videos), currentUser = useDouyinStore(s => s.user);
  const needle = q.trim().replace(/^#/, '').toLocaleLowerCase(), ids = searchVideoIds(q, overlay, currentUser);
  const rooms = ROOM_IDS.filter(id => `${LIVE_ROOMS[id].title} ${users[LIVE_ROOMS[id].hostId].nickname}`.toLocaleLowerCase().includes(needle));
  const authors = Object.values(users).filter(user => user.nickname.toLocaleLowerCase().includes(needle));
  useLayoutEffect(() => {
    const node = ref.current; if (!node) return;
    node.scrollTop = memory.get(key) || 0;
    const selected = memory.get(`searchIndex:${q}`);
    if (selected !== undefined && (tab === 'all' || tab === 'videos')) {
      const card = node.querySelectorAll<HTMLElement>('.dy-video-grid>article')[selected];
      if (card) {
        const bounds = card.getBoundingClientRect(), viewport = node.getBoundingClientRect();
        if (bounds.bottom <= viewport.top || bounds.top >= viewport.bottom) card.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [key, q, tab, memory]);
  return <main ref={ref} className="dy-scroll" data-scroll-container="main" data-scroll-direction="vertical" onScroll={e => memory.set(key, e.currentTarget.scrollTop)}>
    {(tab === 'all' || tab === 'live') && rooms.map(id => { const room = LIVE_ROOMS[id]; return <button className="dy-live-result" key={id} data-room-id={id} {...bindTap('douyin.live.open', { params: { roomId: id } })}><img src={IMAGES[room.media]} alt={room.title}/><span><b>{room.title}</b><small>{t.liveNow} · {room.viewers} {t.liveAudience}</small></span><IcNext/></button>; })}
    {tab === 'users' && authors.map(user => <button className="dy-person-row" key={user.id} {...bindTap('douyin.profile.open', { params: { userId: user.id } })}><Avatar user={user}/><span><b>{user.nickname}</b><p>{user.bio}</p></span><IcNext/></button>)}
    {(tab === 'all' || tab === 'videos') && <VideoGrid ids={ids} q={q}/>}
    {((tab === 'users' && !authors.length) || (tab === 'live' && !rooms.length) || (tab === 'videos' && !ids.length) || (tab === 'all' && !rooms.length && !ids.length)) && <p className="dy-empty">{t.noResults}</p>}
  </main>;
}
export function SearchPage() {
  const [query] = useSearchParams(), q = query.get('q') || '', tab = query.get('tab') || 'all';
  const [term, setTerm] = useState(q), input = useRef<HTMLInputElement>(null), t = useDouyinStrings(), { bindTap, bindAction, go } = useDouyinGestures();
  useEffect(() => setTerm(q), [q]);
  return <Page className="dy-search-page"><Header><form className="dy-search-form" onSubmit={e => { e.preventDefault(); dismissKeyboard(); go('douyin.search.run', { q: term }); }}><input ref={input} aria-label={t.search} placeholder={t.searchHint} value={term} data-action="douyin.search.query.input" data-action-type="input" data-action-params={JSON.stringify({ value: term })} onChange={e => setTerm(e.target.value)}/>{term && <button type="button" className="dy-search-clear" aria-label={t.clearSearch} {...bindAction('douyin.search.query.clear', { onTrigger: () => { setTerm(''); input.current?.focus(); } })}><IcClose size={14}/></button>}<button type="button" {...bindTap('douyin.search.run', { params: { q: term }, beforeTrigger: dismissKeyboard })}>{t.search}</button></form></Header>
    {q ? <><nav className="dy-search-tabs">{[['all', t.all], ['videos', t.videos], ['users', t.users], ['live', t.live]].map(([id, label]) => <button key={id} className={tab === id ? 'active' : ''} {...bindTap('douyin.search.tab.switch', { params: { tab: id } })}>{label}</button>)}</nav><SearchResults q={q} tab={tab}/></> : <Scroll><h3 className="dy-search-heading">{t.guessSearch}</h3><div className="dy-search-suggestions">{[t.defaultTopic, t.topicSuggestion, t.roomSuggestion].map(value => <button key={value} {...bindTap('douyin.search.run', { params: { q: value }, beforeTrigger: () => { setTerm(value); dismissKeyboard(); } })}><IcSearch size={17}/>{value}</button>)}</div></Scroll>}
  </Page>;
}
export function ProfilePage() {
  const { userId = '' } = useParams(), users = useUsers(), user = users[userId], t = useDouyinStrings(), { bindTap, bindAction } = useDouyinGestures();
  const following = useDouyinStore(s => s.user.followingUserIds), currentUser = useDouyinStore(s => s.user), videos = useVideos();
  if (userId === currentUser.id) return <Navigate to="/me" replace/>;
  if (!user) return <Page><Header title={t.profile}/><p className="dy-empty">{t.noResults}</p></Page>;
  const ids = Object.values(videos).filter(v => v.authorId === userId).map(v => v.id), followed = following.includes(userId);
  return <Page className="dy-profile-page"><div className="dy-profile-cover" style={{ backgroundImage: `linear-gradient(transparent, #0008), url(${IMAGES.tram})` }}><Header/><div className="dy-profile-identity"><Avatar user={user} large/><div><h2>{user.nickname}</h2><small>{t.idLabel}：{user.id}</small></div></div></div><Scroll><div className="dy-profile-info"><div className="dy-profile-counts"><span><b>{count(user.likes)}</b> {t.likesReceived}</span><span><b>{user.following}</b> {t.following}</span><span><b>{count(user.followers)}</b> {t.followers}</span></div><p>{user.bio}</p><small>IP：{t.location}</small><div className="dy-profile-buttons"><button className={`dy-follow ${followed ? 'followed' : ''}`} {...bindAction('douyin.user.follow.toggle', { params: { userId }, onTrigger: () => useDouyinStore.getState().toggleFollow(userId) })}>{followed ? t.followed : t.follow}</button><button className="dy-private" aria-label={t.privateMessage} {...bindTap('douyin.chat.open', { params: { userId } })}><IcSend size={22}/><span>{t.privateMessage}</span></button></div></div><h3 className="dy-works-title">{t.works} {ids.length}</h3><VideoGrid ids={ids} source="profile" authorId={userId}/></Scroll></Page>;
}
export function FollowingPage() {
  const t = useDouyinStrings(), users = useUsers(), user = useDouyinStore(s => s.user), { bindTap } = useDouyinGestures();
  const [query] = useSearchParams(), tab = query.get('tab') || 'following', [term, setTerm] = useState('');
  const mutual = user.followingUserIds.filter(id => user.followedByUserIds?.includes(id));
  const ids = tab === 'followers' ? user.followedByUserIds || [] : tab === 'mutual' || tab === 'friends' ? mutual : user.followingUserIds;
  const visible = ids.filter(id => users[id] && `${users[id].nickname} ${id}`.toLocaleLowerCase().includes(term.trim().toLocaleLowerCase()));
  return <Page className="dy-following-page"><Header><nav className="dy-following-tabs">{[['mutual', t.mutual], ['following', t.following], ['followers', t.followers], ['friends', t.friends]].map(([id, label]) => <button key={id} className={tab === id ? 'active' : ''} aria-current={tab === id ? 'page' : undefined} {...bindTap('douyin.following.tab.switch', { params: { tab: id } })}>{label}</button>)}</nav></Header><div className="dy-following-search"><IcSearch size={20}/><input aria-label={t.searchPeople} placeholder={t.searchPeople} value={term} data-action="douyin.following.query.input" data-action-type="input" onChange={e => setTerm(e.target.value)}/></div><div className="dy-following-heading"><span>{tab === 'following' ? t.myFollowing : tab === 'followers' ? t.followers : t.mutual} ({ids.length})</span></div><Scroll memoryKey={`following:${tab}:${term}`}>{visible.map(id => <button className="dy-person-row" key={id} data-user-id={id} {...bindTap('douyin.profile.open', { params: { userId: id } })}><Avatar user={users[id]}/><span><b>{users[id].nickname}</b><p>{users[id].bio}</p></span><small className="dy-followed-label">{mutual.includes(id) ? t.mutual : user.followingUserIds.includes(id) ? t.followed : t.follow}</small></button>)}{!visible.length && <p className="dy-empty">{term.trim() ? t.noResults : tab === 'following' ? t.noFollowing : t.noUsers}</p>}</Scroll></Page>;
}
