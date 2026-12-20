import { useBackWithFallback as useProfileReturn } from '@/os/hooks/useBackWithFallback';
import { useContext, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Page, Header, Scroll, PostCard, UserLink, VideoGrid, Avatar, Sheet, useContent, MediaImage, ToastContext, dismissKeyboard } from '../components';
import { useWeiboStore } from '../state';
import { useWeiboGestures } from '../hooks/useWeiboGestures';
import { useWeiboStrings } from '../hooks/useWeiboStrings';
import { IcPlus, IcSearch, IcWrite, IcMail, IcLike, IcStar, IcUsers, IcNext, IcSettings, IcCheck, IcImage } from '../res/icons';
import { HOME_POST_IDS } from '../data';

export function HomePage() {
  const t = useWeiboStrings(), { bindTap, bindBack } = useWeiboGestures();
  const { posts } = useContent(), user = useWeiboStore(s => s.user), [query] = useSearchParams();
  const following = query.get('tab') === 'following';
  const entries = following ? Object.values(posts).filter(post => user.followingUserIds.includes(post.authorId)).sort((a, b) => b.createdAt - a.createdAt) : [...user.postIds, ...HOME_POST_IDS].map(id => posts[id]).filter(Boolean);
  return <Page tabs>
    <header className="wb-header wb-home-header"><button className="wb-icon" aria-label={t.search} {...bindTap('weibo.search.open')}><IcSearch size={25}/></button><div className="wb-top-tabs">
      <button className={!following ? 'selected' : ''} {...bindTap('weibo.home.feed.switch', { params: { tab: 'recommend' } })}>{t.recommend}</button><button className={following ? 'selected' : ''} {...bindTap('weibo.home.feed.switch', { params: { tab: 'following' } })}>{t.following}</button>
    </div><button className="wb-icon" aria-label={t.write} {...bindTap('weibo.home.menu.open')}><IcPlus size={30}/></button></header>
    <Scroll memoryKey={`home:${following ? 'following' : 'recommend'}`}>{entries.map(post => <PostCard key={post.id} post={post}/>)}{!entries.length && <p className="wb-empty">{t.empty}</p>}</Scroll>
    {query.get('menu') === 'compose' && <><button className="wb-backdrop" aria-label={t.cancel} {...bindBack()}/><div className="wb-compose-menu" role="dialog" aria-label={t.write}><button {...bindTap('weibo.compose.open')}><IcWrite size={25}/>{t.write}</button><button {...bindTap('weibo.compose.photos.open')}><IcImage size={25}/>{t.photos}</button></div></>}
  </Page>;
}
export function VideosPage() {
  const t = useWeiboStrings(), { bindTap } = useWeiboGestures(), { posts } = useContent();
  return <Page tabs><Header title={t.videos} noBack right={<button className="wb-icon" aria-label={t.search} {...bindTap('weibo.search.open')}><IcSearch/></button>}/><Scroll><VideoGrid posts={Object.values(posts).filter(p => p.video)}/></Scroll></Page>;
}
export function ExplorePage() {
  const t = useWeiboStrings(), { bindTap } = useWeiboGestures(), { posts } = useContent();
  return <Page tabs><header className="wb-discover-search"><button {...bindTap('weibo.search.open')}><IcSearch size={21}/><span>{t.searchHint}</span><b>{t.search}</b></button></header><Scroll>
    <div className="wb-trending"><h3>{t.trending} <small>HOT</small></h3><div>{[t.trending1, t.trending2, t.trending3, t.trending4, t.trending5, t.trending6].map((text, i) => <button key={text} {...bindTap('weibo.search.open')}><i>{i + 1}</i>{text}</button>)}</div></div><PostCard post={posts['recommended-01']}/>
    {HOME_POST_IDS.filter(id => id !== 'recommended-01' && id.startsWith('feed-')).map(id => <PostCard key={id} post={posts[id]}/>)}
  </Scroll></Page>;
}
export function SearchPage() {
  const t = useWeiboStrings(), { bindTap, go, bindBack } = useWeiboGestures();
  const [query] = useSearchParams(), [input, setInput] = useState(query.get('q') || ''); const { users, posts } = useContent();
  const routeQuery = query.get('q') || '';
  useEffect(() => setInput(routeQuery), [routeQuery]);
  const q = (query.get('q') || '').trim().toLocaleLowerCase(), tab = query.get('tab');
  const foundUsers = Object.values(users).filter(u => q && u.nickname.toLocaleLowerCase().includes(q));
  const foundPosts = Object.values(posts).filter(p => q && (p.body.toLocaleLowerCase().includes(q) || foundUsers.some(u => u.id === p.authorId)));
  const search = () => { dismissKeyboard(); go('weibo.search.run', { q: input.trim() }); };
  return <Page><form className="wb-search-bar" onSubmit={e => { e.preventDefault(); search(); }}><button type="button" className="wb-icon" aria-label={t.back} {...bindBack()}><IcNext className="wb-flip"/></button><label><IcSearch size={18}/><input aria-label={t.search} placeholder={t.searchHint} value={input} data-action="weibo.search.input" data-action-type="input" data-action-params={JSON.stringify({ value: input })} onChange={e => setInput(e.target.value)}/></label><button type="submit" {...bindTap('weibo.search.run', { params: { q: input.trim() }, preventDefault: true, onTrigger: search })}>{t.search}</button></form>
    <div className="wb-search-tabs"><button className={!tab || tab === 'all' ? 'selected' : ''} {...bindTap('weibo.search.tab.switch', { params: { tab: 'all' } })}>{t.all}</button><button className={tab === 'users' ? 'selected' : ''} {...bindTap('weibo.search.tab.switch', { params: { tab: 'users' } })}>{t.users}</button><button className={tab === 'videos' ? 'selected' : ''} {...bindTap('weibo.search.tab.switch', { params: { tab: 'videos' } })}>{t.videos}</button></div>
    <Scroll memoryKey={`search:${q}:${tab}`}>
      {!q ? <p className="wb-empty">{t.searchHint}</p> : <>{tab !== 'videos' && foundUsers.map(u => <div className="wb-search-user" key={u.id}><UserLink user={u}/><p>{u.bio}</p><small>{t.fans} {u.followers}</small></div>)}{tab !== 'users' && (tab === 'videos' ? <VideoGrid posts={foundPosts.filter(p => p.video)}/> : foundPosts.map(p => <PostCard post={p} key={p.id}/>))}{(tab === 'users' ? foundUsers.length === 0 : tab === 'videos' ? !foundPosts.some(p => p.video) : foundPosts.length === 0 && foundUsers.length === 0) && <p className="wb-empty">{t.noResult}</p>}</>}
    </Scroll></Page>;
}
export function ProfilePage() {
  const { userId = '' } = useParams(), [query] = useSearchParams(), { users, posts } = useContent();
  const current = useWeiboStore(s => s.user), t = useWeiboStrings(), { bindTap, bindAction, go } = useWeiboGestures();
  const user = users[userId], own = userId === current.id, videos = query.get('tab') === 'videos';
  if (!user) return <Page><Header title={t.users}/><p className="wb-empty">{t.noResult}</p></Page>;
  const entries = own ? current.postIds.map(id => posts[id]).filter(Boolean) : Object.values(posts).filter(p => p.authorId === userId).sort((a, b) => b.createdAt - a.createdAt);
  const followed = current.followingUserIds.includes(userId);
  return <Page><Header title={user.nickname}/><Scroll><div className="wb-cover"><MediaImage path={own ? 'desk' : entries[0]?.poster || 'tram'} alt={t.profileCover}/></div><div className="wb-profile-info"><Avatar user={user} large/><h2>{user.nickname}</h2><div className="wb-profile-counts"><span><b>{user.followers + Number(followed)}</b> {t.fans}</span><span><b>{user.following}</b> {t.following}</span><span><b>{entries.length}</b> {t.posts}</span></div><p>{user.bio}</p>
    {own && <button className="wb-outline" {...bindTap('weibo.profile.edit.open')}>{t.editProfile}</button>}</div>
    <div className="wb-profile-tabs"><button className={!videos ? 'selected' : ''} {...bindTap('weibo.profile.tab.switch', { params: { userId, tab: 'posts' } })}>{t.posts}</button><button className={videos ? 'selected' : ''} {...bindTap('weibo.profile.tab.switch', { params: { userId, tab: 'videos' } })}>{t.videos}</button></div>
    {videos ? <VideoGrid posts={entries.filter(p => p.video)}/> : entries.map(post => <PostCard key={post.id} post={post}/>)}<p className="wb-list-end">{entries.length ? t.allRead : t.noPosts}</p>
  </Scroll>{!own && <div className="wb-profile-footer"><button className="wb-profile-message" {...bindAction('weibo.profile.message.open', {params:{userId},onTrigger:()=>{const chatId=useWeiboStore.getState().ensureChat(userId);if(chatId)go('weibo.chat.open',{chatId});}})}><IcMail size={19}/>{t.directMessage}</button><button className={followed ? 'wb-outline' : 'wb-primary'} aria-pressed={followed} {...bindAction('weibo.user.follow.toggle', { params: { userId }, onTrigger: () => useWeiboStore.getState().toggleFollow(userId) })}>{followed ? <IcCheck size={17}/> : <IcPlus size={17}/>} {followed ? t.followed : t.follow}</button></div>}</Page>;
}
export function MePage() {
  const user = useWeiboStore(s => s.user), t = useWeiboStrings(), { bindTap } = useWeiboGestures();
  return <Page tabs><Header title={t.me} noBack right={<span className="wb-icon"><IcSettings size={23}/></span>}/><Scroll><div className="wb-me-summary"><button className="wb-me-user" {...bindTap('weibo.profile.open', { params: { userId: user.id } })}><Avatar user={user} large/><span><h2>{user.nickname}</h2><small>{user.bio}</small></span><IcNext size={20}/></button><div className="wb-me-counts"><button {...bindTap('weibo.list.open', { params: { kind: 'posts' } })}><b>{user.postIds.length}</b>{t.posts}</button><button {...bindTap('weibo.list.open', { params: { kind: 'following' } })}><b>{user.followingUserIds.length}</b>{t.following}</button><span><b>{user.followers}</b>{t.fans}</span></div></div>
    <div className="wb-me-tools"><button {...bindTap('weibo.list.open', { params: { kind: 'posts' } })}><IcWrite color="#ff8200"/>{t.myPosts}</button><button {...bindTap('weibo.list.open', { params: { kind: 'likes' } })}><IcLike color="#ff9d27"/>{t.myLikes}<small>{user.likedPostIds.length}</small></button><button {...bindTap('weibo.list.open', { params: { kind: 'saves' } })}><IcStar color="#f3b747"/>{t.mySaves}<small>{user.savedPostIds.length}</small></button><button {...bindTap('weibo.list.open', { params: { kind: 'following' } })}><IcUsers color="#65b6e5"/>{t.myFollowing}<small>{user.followingUserIds.length}</small></button></div>
  </Scroll></Page>;
}
export function ListPage() {
  const { kind = '' } = useParams(), { users, posts } = useContent(), user = useWeiboStore(s => s.user), t = useWeiboStrings();
  const ids = kind === 'likes' ? user.likedPostIds : kind === 'saves' ? user.savedPostIds : kind === 'posts' ? user.postIds : [];
  const title = kind === 'likes' ? t.myLikes : kind === 'saves' ? t.mySaves : kind === 'following' ? t.myFollowing : t.myPosts;
  return <Page><Header title={title}/><Scroll>{kind === 'following' ? user.followingUserIds.map(id => <div className="wb-search-user" key={id}><UserLink user={users[id]}/></div>) : ids.filter(id => posts[id]).map(id => <PostCard key={id} post={posts[id]}/>)}<p className="wb-list-end">{t.allRead}</p></Scroll></Page>;
}
export function EditProfilePage() {
  const returnToProfile = useProfileReturn('/me', true);
  const user = useWeiboStore(s => s.user), t = useWeiboStrings(), { bindTap, bindAction, back } = useWeiboGestures(), toast = useContext(ToastContext);
  const [nickname, setNickname] = useState(user.nickname), [bio, setBio] = useState(user.bio);
  return <Page><Header title={t.editProfile} right={<button className="wb-orange" disabled={!nickname.trim()} data-keep-keyboard="true" {...bindAction('weibo.profile.save.submit', { onTrigger: () => { useWeiboStore.getState().updateProfile({ nickname, bio }); dismissKeyboard(); toast(t.profileSaved); returnToProfile(); } })}>{t.done}</button>}/><Scroll><button className="wb-edit-avatar" {...bindTap('weibo.profile.avatar.open')}><Avatar user={user} large/><span>{t.changeAvatar}</span><IcNext size={18}/></button><label className="wb-edit-row"><span>{t.nickname}</span><input data-caret-on-focus="end" aria-label={t.nickname} value={nickname} maxLength={30} data-action="weibo.profile.name.input" data-action-type="input" data-action-params={JSON.stringify({ value: nickname })} onChange={e => setNickname(e.target.value)}/></label><label className="wb-edit-row"><span>{t.bio}</span><textarea data-caret-on-focus="end" aria-label={t.bio} value={bio} maxLength={200} data-action="weibo.profile.bio.input" data-action-type="input" data-action-params={JSON.stringify({ value: bio })} onChange={e => setBio(e.target.value)}/></label></Scroll></Page>;
}
