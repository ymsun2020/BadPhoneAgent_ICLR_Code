import { LiveTools } from './LiveTools';
import { useLocale } from '@/os/locale';
import { useContext, useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { BASE_LIVE_MESSAGES, LIVE_ROOMS, ROOM_IDS } from '../data';
import { useDouyinStore } from '../state';
import { useDouyinGestures } from '../hooks/useDouyinGestures';
import { useDouyinStrings } from '../hooks/useDouyinStrings';
import { Avatar, dismissKeyboard, FeedHeader, Header, IMAGES, MessageBody, Page, ToastContext, useUsers } from '../components';
import { IcAt, IcClose, IcGift, IcLike, IcMic, IcMore, IcNext, IcPlus, IcShare, IcSmile } from '../res/icons';
function LiveBackground({ media }: { media: string }) {
  return <div className={`dy-live-background ${media === 'host' ? 'portrait' : ''}`}><img className="dy-live-back-image" src={IMAGES[media]} alt=""/>{media === 'host' && <img className="dy-live-person" src={IMAGES.host} alt=""/>}</div>;
}
export function LivePreviewPage() {
  const t = useDouyinStrings(), { bindTap } = useDouyinGestures(), users = useUsers();
  return <Page dark tabs className="dy-live-preview"><FeedHeader live/><main className="dy-live-preview-list" data-scroll-container="main" data-scroll-direction="vertical">{ROOM_IDS.map(id => { const room = LIVE_ROOMS[id]; return <article key={id} data-room-id={id}><LiveBackground media={room.media}/><div className="dy-live-discovery">{t.liveDiscovery}</div><button className="dy-enter-live" {...bindTap('douyin.live.open', { params: { roomId: id } })}>▥ {t.enterLive}</button><div className="dy-live-preview-caption"><b>{t.liveNow}</b><h2>@{users[room.hostId].nickname}</h2><p>{room.title}</p></div></article>; })}</main></Page>;
}
export function LiveRoomPage() {
  const { roomId = '' } = useParams(), [query] = useSearchParams(), panel = query.get('panel');
  const room = LIVE_ROOMS[roomId], t = useDouyinStrings(), users = useUsers();
  const zh=useLocale()!=='en',likes=useDouyinStore(s=>s.liveLikes?.[roomId]||0);
  const [tool,setTool]=useState<'gift'|'share'|null>(null);
  const { bindBack, bindTap, bindAction, back } = useDouyinGestures(), notify = useContext(ToastContext);
  const user = useDouyinStore(s => s.user), overlay = useDouyinStore(s => s.liveMessages), key = `live:${roomId}`, body = useDouyinStore(s => s.drafts[key] || '');
  const records = Object.values({ ...BASE_LIVE_MESSAGES, ...overlay }).filter(m => m.roomId === roomId), end = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [records.length, panel]);
  useEffect(() => { if (panel === 'input') input.current?.focus(); }, [panel]);
  if (!room) return <Page><Header title={t.live}/><p className="dy-empty">{t.notAvailable}</p></Page>;
  const host = users[room.hostId], followed = user.followingUserIds.includes(host.id);
  return <Page dark className="dy-live-room"><LiveBackground media={room.media}/>
    <header className="dy-live-header"><button className="dy-live-host" {...bindTap('douyin.profile.open', { params: { userId: host.id } })}><Avatar user={host}/><span><b>{host.nickname}</b><small>{8926+likes} {t.liveLikes}</small></span></button><button className="dy-live-follow" {...bindAction('douyin.user.follow.toggle', { params: { userId: host.id }, onTrigger: () => useDouyinStore.getState().toggleFollow(host.id) })}>{followed ? t.followed : t.follow}</button><span className="dy-audience">{room.viewers}</span><button className="dy-icon" aria-label={t.close} {...bindBack()}><IcClose size={26}/></button></header>
    <div className="dy-live-subheader"><span>{room.title}</span><span>{t.liveSquare} <IcNext size={14}/></span></div>
    <div className="dy-live-space"/>
    <div className="dy-live-log" data-scroll-container="main" data-scroll-direction="vertical">{records.map(message => <p key={message.id} data-live-message-id={message.id} className={message.senderId === user.id ? 'own' : ''}><span className="dy-live-badge">{message.senderId === user.id ? '1' : '12'}</span><b>{users[message.senderId]?.nickname || t.liveWelcome}：</b><MessageBody body={message.body}/></p>)}<div ref={end}/></div>
    {!panel ? <div className="dy-live-toolbar"><button className="dy-live-prompt" {...bindTap('douyin.live.input.open', { params: { roomId } })}>{t.saySomething}</button><button className="dy-icon" aria-label={t.emoji} {...bindTap('douyin.live.input.open', { params: { roomId } })}><IcSmile size={29}/></button><button className="dy-pink" aria-label={zh?'点赞直播':'Like live room'} data-action="douyin.live.like" onClick={()=>useDouyinStore.getState().likeLive(roomId)}><IcLike fill="currentColor" size={31}/></button><button className="dy-gift" aria-label={zh?'礼物':'Gifts'} onClick={()=>{dismissKeyboard();setTool('gift');}}><IcGift size={29}/></button><button aria-label={zh?'分享直播':'Share live room'} onClick={()=>{dismissKeyboard();setTool('share');}}><IcShare size={29}/></button></div> :
      <section className="dy-live-composer" role="dialog" aria-label={t.saySomething} data-keep-keyboard="true"><div className="dy-compose-row"><input ref={input} value={body} placeholder={t.saySomething} aria-label={t.saySomething} data-action="douyin.live.body.input" data-action-type="input" data-action-params={JSON.stringify({ value: body })} onChange={e => useDouyinStore.getState().updateDraft(key, e.target.value)}/><button className="dy-send" disabled={!body.trim()} onPointerDown={e => e.preventDefault()} {...bindAction('douyin.live.send.submit', { onTrigger: () => { if (useDouyinStore.getState().sendLiveMessage(roomId)) { dismissKeyboard(); back(panel === 'emoji' ? 2 : 1); notify('sent'); } } })}>{t.send}</button></div>
      <div className="dy-input-tools"><span aria-hidden="true">😂</span><span aria-hidden="true">🐺</span><span aria-hidden="true">🫰</span><IcAt/><IcMic/>{panel === 'emoji' ? <button className="dy-icon dy-pink" aria-label={t.back} {...bindBack()}><IcSmile/></button> : <button className="dy-icon" aria-label={t.emoji} {...bindTap('douyin.live.emoji.open', { params: { roomId }, beforeTrigger: dismissKeyboard })}><IcSmile/></button>}<IcPlus/></div>
      {panel === 'emoji' && <div className="dy-emoji-panel"><h4>{t.frequentEmoji}</h4><div>{[['[奸笑]', '😏', t.grin], ['[微笑]', '🙂', t.smile], ['[捂脸]', '🤦', t.laugh], ['[爱心]', '❤️', t.heart], ['[赞]', '👍', t.thumbsUp]].map(([value, glyph, label]) => <button key={value} aria-label={label} {...bindAction('douyin.live.emoji.insert', { params: { value }, onTrigger: () => useDouyinStore.getState().updateDraft(key, body + value) })}><span>{glyph}</span><small>{label}</small></button>)}</div><p>{t.smallEmoji}</p></div>}
      </section>}
    {tool&&<LiveTools roomId={roomId} mode={tool} onClose={()=>setTool(null)}/>}
  </Page>;
}
