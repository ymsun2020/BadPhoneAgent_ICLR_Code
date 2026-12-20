import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Download, Heart, Home, ListMusic, MoreHorizontal, Music2, Pause, Play, Radio, Search, SkipForward, Sparkles, User, Video } from 'lucide-react';
import { getSong, type Song } from './data';
import { useQQMusicStore } from './state';
import { useMusic } from './hooks';

export function Cover({ song, className = '' }: { song: Song; className?: string }) {
  return <div className={`qm-cover ${className}`} style={{ '--cover-bg': song.color, '--cover-accent': song.accent } as React.CSSProperties} aria-label={song.title}><span className="qm-cover-lines"/><Music2/><strong>{song.title}</strong></div>;
}
export function Header({ title, right }: { title: string; right?: React.ReactNode }) {
  const { bindBack, zh } = useMusic();
  return <header className="qm-header"><button aria-label={zh ? '返回' : 'Back'} {...bindBack()}><ArrowLeft/></button><h1>{title}</h1><div>{right}</div></header>;
}
export function SearchBar() {
  const { bindTap, zh } = useMusic();
  return <header className="qm-searchbar"><button {...bindTap<HTMLButtonElement>('search.open')}><span className="qm-yuanbao">◉</span><Search size={14}/><span>{zh ? '搜索歌曲、歌手、专辑' : 'Search songs and artists'}</span></button><button aria-label={zh ? '我的音乐' : 'My music'} {...bindTap<HTMLButtonElement>('tab.me')}><Music2 size={21}/></button><button aria-label={zh ? '设置' : 'Settings'} {...bindTap<HTMLButtonElement>('settings.open')}><MoreHorizontal size={23}/></button></header>;
}
export function Tabs() {
  const { bindTap, zh } = useMusic(); const location = useLocation();
  const tabs = [ ['/', zh ? '首页' : 'Home', Home], ['/discover/video', zh ? '视频' : 'Video', Video], ['/discover/radio', zh ? '播客' : 'Radio', Radio], ['/discover/stars', zh ? '星光' : 'Explore', Sparkles], ['/me', zh ? '我的' : 'Me', User] ] as const;
  return <nav className="qm-tabs" data-hide-on-keyboard>{tabs.map(([path, label, Icon]) => <button key={path} aria-current={location.pathname === path ? 'page' : undefined} {...(path === '/' ? bindTap<HTMLButtonElement>('tab.home') : path === '/me' ? bindTap<HTMLButtonElement>('tab.me') : bindTap<HTMLButtonElement>('tab.discover', { params: { kind: path.split('/').at(-1)! } }))}><Icon size={20}/><span>{label}</span></button>)}</nav>;
}
export function MiniPlayer() {
  const { bindTap, act, zh } = useMusic();
  const id = useQQMusicStore(s => s.currentSongId), playing = useQQMusicStore(s => s.playing);
  const liked = useQQMusicStore(s => s.likedSongs.includes(id)); const song = getSong(id)!;
  return <div className="qm-mini" data-hide-on-keyboard><button className="qm-mini-song" {...bindTap<HTMLButtonElement>('player.open', { params: { id } })}><Cover song={song}/><span>{song.title}<small>{song.artist}</small></span></button><button className={liked ? 'liked' : ''} aria-label={zh ? '收藏歌曲' : 'Like song'} {...act('song.like', () => useQQMusicStore.getState().toggleLikeSong(id))}><Heart fill={liked ? 'currentColor' : 'none'} size={19}/></button><button aria-label={playing ? (zh ? '暂停' : 'Pause') : (zh ? '播放' : 'Play')} {...act('player.toggle', () => useQQMusicStore.getState().togglePlayback())}>{playing ? <Pause size={22}/> : <Play size={22} fill="currentColor"/>}</button><button aria-label={zh ? '播放列表' : 'Queue'} {...bindTap<HTMLButtonElement>('library.open', { params: { tab: 'queue' } })}><ListMusic size={22}/></button></div>;
}
export function SongRow({ song, onSelect }: { song: Song; onSelect?: () => void }) {
  const { bindTap, act, go, zh } = useMusic();
  const liked = useQQMusicStore(s => s.likedSongs.includes(song.id));
  return <div className="qm-song-row" data-song-id={song.id}><button className="qm-song-main" {...act('song.play', () => { useQQMusicStore.getState().play(song.id); if (onSelect) onSelect(); else go('player.open', { id: song.id }); })}><Cover song={song}/><span><strong>{song.title}</strong><small>{song.audio?<b>本地</b>:<b>VIP</b>} {song.artist} · {song.album}</small></span></button><button className={liked ? 'liked' : ''} aria-label={`${zh ? '收藏' : 'Like'} ${song.title}`} {...act('song.like', () => useQQMusicStore.getState().toggleLikeSong(song.id))}><Heart size={18} fill={liked ? 'currentColor' : 'none'}/></button><button aria-label={`${song.title} ${zh ? '更多' : 'More'}`} {...bindTap<HTMLButtonElement>('song.actions.open', { params: { id: song.id } })}><MoreHorizontal size={21}/></button></div>;
}
export function Empty({ children }: { children: React.ReactNode }) { return <p className="qm-empty">{children}</p>; }
export function Avatar({ text = '乐' }: { text?: string }) { return <span className="qm-avatar">{text.slice(0, 1)}</span>; }

export function MediaNotice(){
 const {zh}=useMusic(),navigate=useNavigate(),notice=useQQMusicStore(s=>s.mediaNotice);
 if(!notice)return null;
 const text=notice==='unavailable'?(zh?'这首歌暂无可播放音源':'No audio is available for this track'):notice==='play-error'?(zh?'播放未能开始，请点击播放重试':'Playback could not start. Tap Play to retry'):notice==='download-error'?(zh?'下载失败，请重试':'Download failed. Please retry'):(zh?'音频已保存到音乐文件夹':'Audio saved to the Music folder');
 return <div className="qm-media-notice" role="status">{text}{notice==='unavailable'&&<button onClick={()=>{useQQMusicStore.getState().play('afternoon-demo');navigate('/player/afternoon-demo');}}>{zh?"试听音乐":"Listen now"}</button>}</div>;
}
