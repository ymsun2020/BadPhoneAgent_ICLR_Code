import * as FileSystem from '../../os/FileSystemService';
import { createAppStoreWithActions } from '../../os/createAppStore';
import { now } from '../../os/TimeService';
import MediaSessionService from '../../os/MediaSessionService';
import { getSong, songs, sampleComments, type Comment } from './data';

interface MusicState {
  user: { name: string; gender: string; region: string; birthday: string };
  theme: 'light' | 'dark';
  currentSongId: string;
  playing: boolean;
  position: number;
  repeat: boolean;
  recentSongs: string[];
  likedSongs: string[];
  downloadedSongs: string[];
  downloadFiles: Record<string, string>;
  downloading: string[];
  mediaNotice: 'unavailable' | 'play-error' | 'download-error' | 'downloaded' | '';
  subscribedPodcasts: string[];
  episodePositions: Record<string, number>;
  searchHistory: string[];
  comments: Comment[];
  commentDrafts: Record<string, string>;
  commentReplyTargets: Record<string, string | null>;
  likedComments: string[];
  playlists: { id: string; name: string; songIds: string[] }[];
}
interface MusicActions {
  play: (id: string) => void;
  togglePlayback: () => void;
  seek: (seconds: number) => void;
  skip: (direction: number) => void;
  syncPosition: (seconds: number) => void;
  failPlayback: () => void;
  togglePodcast: (id: string) => void;
  toggleRepeat: () => void;
  toggleLikeSong: (id: string) => void;
  downloadSong: (id: string) => Promise<boolean>;
  search: (query: string) => void;
  clearSearchHistory: () => void;
  setCommentDraft: (songId: string, text: string) => void;
  setCommentReply: (songId: string, parentId: string | null) => void;
  publishComment: (songId: string, parentId?: string) => boolean;
  toggleCommentLike: (id: string) => void;
  deleteComment: (id: string) => void;
  updateName: (name: string) => boolean;
  updateProfile: (patch: Partial<MusicState['user']>) => void;
  setTheme: (theme: MusicState['theme']) => void;
  createPlaylist: (name: string) => string | null;
  addToPlaylist: (playlistId: string, songId: string) => void;
}

export const useQQMusicStore = createAppStoreWithActions<MusicState, MusicActions>('qqmusic', {
  user: { name: '听风的乐迷', gender: '请选择', region: '', birthday: '' }, theme: 'light',
  currentSongId: 'suyan', playing: false, position: 0, repeat: false, recentSongs: [], likedSongs: [], downloadedSongs: [], searchHistory: [],
  downloadFiles: {}, downloading: [], mediaNotice: '', subscribedPodcasts: [], episodePositions: {},
  comments: [], commentDrafts: {}, commentReplyTargets: {}, likedComments: [], playlists: [{ id: 'my-playlist', name: '我的歌单', songIds: ['suyan', 'qinghuaci'] }],
}, (set, get) => ({
  play: id => {
    const song=getSong(id);if (!song) return;
    set(state => ({ currentSongId: id, playing: !!song.audio, mediaNotice: song.audio?'':'unavailable', position: state.currentSongId === id ? state.position : song.kind==='podcast'?(state.episodePositions[id]??0):0, recentSongs: [id, ...state.recentSongs.filter(item => item !== id)].slice(0, 50) }));
  },
  togglePlayback: () => {const s=get();if(s.playing)set({playing:false});else s.play(s.currentSongId);},
  seek: seconds => {if(Number.isFinite(seconds))get().syncPosition(Math.max(0,Math.min(seconds,getSong(get().currentSongId)?.duration??0)));},
  skip: direction => { const queue=songs.filter(song=>song.audio), index=queue.findIndex(song=>song.id===get().currentSongId); if(queue.length)get().play(queue[index<0?(direction<0?queue.length-1:0):(index+direction+queue.length)%queue.length].id); },
  syncPosition: seconds => {if(!Number.isFinite(seconds))return;set(s=>({position:seconds,...(getSong(s.currentSongId)?.kind==='podcast'?{episodePositions:{...s.episodePositions,[s.currentSongId]:seconds}}:{})}));},
  failPlayback: () => set({playing:false,mediaNotice:'play-error'}),
  togglePodcast: id => {if(getSong(id)?.kind!=='podcast')return;set(s=>({subscribedPodcasts:s.subscribedPodcasts.includes(id)?s.subscribedPodcasts.filter(item=>item!==id):[...s.subscribedPodcasts,id]}));},
  toggleRepeat: () => set(state => ({ repeat: !state.repeat })),
  toggleLikeSong: id => { if (getSong(id)) set(state => ({ likedSongs: state.likedSongs.includes(id) ? state.likedSongs.filter(item => item !== id) : [...state.likedSongs, id] })); },
  downloadSong: async id => {
    const song=getSong(id);if(!song?.audio){set({mediaNotice:'unavailable'});return false;}
    if(get().downloading.includes(id))return false;
    set(s=>({downloading:[...s.downloading,id],mediaNotice:''}));
    try{
      const response=await fetch(song.audio);if(!response.ok)throw new Error('Audio unavailable');
      const file=await response.blob();if(!file.size)throw new Error('Empty audio');
      const path=`/sdcard/Music/QQ音乐/${song.title}.wav`;
      await FileSystem.writeFile(path,file,{mimeType:'audio/wav'});
      set(s=>({downloadFiles:{...s.downloadFiles,[id]:path},downloadedSongs:[...new Set([...s.downloadedSongs,id])],mediaNotice:'downloaded'}));return true;
    }catch{set({mediaNotice:'download-error'});return false;}
    finally{set(s=>({downloading:s.downloading.filter(item=>item!==id)}));}
  },
  search: query => { const q = query.trim(); if (q) set(state => ({ searchHistory: [q, ...state.searchHistory.filter(item => item !== q)].slice(0, 20) })); },
  clearSearchHistory: () => set({ searchHistory: [] }),
  setCommentDraft: (songId, text) => { if (getSong(songId)) set(state => ({ commentDrafts: { ...state.commentDrafts, [songId]: text } })); },
  setCommentReply: (songId, parentId) => {
    const song=getSong(songId);if(!song)return;
    if(parentId&&!get().comments.some(c=>c.id===parentId&&c.songId===songId)&&!sampleComments(song,true).some(c=>c.id===parentId))return;
    set(state=>({commentReplyTargets:{...state.commentReplyTargets,[songId]:parentId}}));
  },
  publishComment: (songId, parentId) => {
    const current=get(),text = (current.commentDrafts[songId] ?? '').trim(),song=getSong(songId);
    const target=parentId??current.commentReplyTargets[songId]??undefined;
    if (!text || !song) return false;
    if(target&&!current.comments.some(c=>c.id===target&&c.songId===songId)&&!sampleComments(song,true).some(c=>c.id===target))return false;
    set(state => ({ comments: [{ id: `comment_${now()}_${state.comments.length + 1}`, songId, user: state.user.name, text, likes: 0, createdAt: now(), owned: true, ...(target ? { parentId:target } : {}) }, ...state.comments], commentDrafts: { ...state.commentDrafts, [songId]: '' },commentReplyTargets:{...state.commentReplyTargets,[songId]:null} }));
    return true;
  },
  toggleCommentLike: id => set(state => ({ likedComments: state.likedComments.includes(id) ? state.likedComments.filter(item => item !== id) : [...state.likedComments, id] })),
  deleteComment: id => {
    const state=get();if(!state.comments.some(c=>c.id===id&&c.owned))return;
    const removed=new Set([id]);let previous=0;
    while(previous!==removed.size){previous=removed.size;state.comments.forEach(c=>{if(c.parentId&&removed.has(c.parentId))removed.add(c.id);});}
    set({comments:state.comments.filter(c=>!removed.has(c.id)),likedComments:state.likedComments.filter(id=>!removed.has(id))});
  },
  updateName: name => { const value = name.trim(); if (!value || Array.from(value).length > 15) return false; set(state => ({ user: { ...state.user, name: value } })); return true; },
  updateProfile: patch => set(state => ({ user: { ...state.user, gender: patch.gender ?? state.user.gender, region: patch.region ?? state.user.region, birthday: patch.birthday ?? state.user.birthday } })),
  setTheme: theme => set({ theme }),
  createPlaylist: name => { const value = name.trim(); if (!value) return null; const id = `playlist_${now()}_${get().playlists.length + 1}`; set(state => ({ playlists: [...state.playlists, { id, name: value.slice(0, 40), songIds: [] }] })); return id; },
  addToPlaylist: (playlistId, songId) => { if (!getSong(songId)) return; set(state => ({ playlists: state.playlists.map(item => item.id === playlistId && !item.songIds.includes(songId) ? { ...item, songIds: [...item.songIds, songId] } : item) })); },
}), { partialize: state => Object.fromEntries(Object.entries(state).filter(([key,value])=>typeof value!=='function'&&!['downloading','playing','mediaNotice'].includes(key))) });

useQQMusicStore.subscribe((state, previous) => {
  if (state.currentSongId === previous.currentSongId && state.playing === previous.playing && state.position === previous.position) return;
  const song = getSong(state.currentSongId);
  if (song) MediaSessionService.setActiveSession({ title: song.title, artist: song.artist, durationMs: song.duration * 1000, positionMs: state.position * 1000, isPlaying: state.playing, packageName: 'com.tencent.qqmusic', activityClass: 'com.tencent.qqmusic.activity.AppStarterActivity' });
});
